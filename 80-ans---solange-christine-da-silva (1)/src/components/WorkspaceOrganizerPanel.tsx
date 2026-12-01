import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  LogOut,
  Plus,
  RefreshCw,
  Table2,
  X,
} from 'lucide-react';
import {
  getAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../services/googleAuth';
import {
  createBirthdayRsvpForm,
  createRsvpSpreadsheetAndExport,
  exportRowsToExistingSheet,
  extractFormIdFromInput,
  getGoogleForm,
  getGoogleFormResponses,
  getSpreadsheetMetadata,
  listGoogleForms,
  listGoogleSheets,
  readSheetValues,
  type DriveFileSummary,
  type GoogleFormDetails,
  type ParsedFormResponse,
  type SpreadsheetSummary,
} from '../services/googleWorkspaceApi';
import { GoogleSignInButton } from './GoogleSignInButton';

interface WorkspaceOrganizerPanelProps {
  onFormConnected: (responderUri: string, formTitle: string) => void;
}

interface PendingConfirmation {
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
}

const CONNECTED_FORM_ID_KEY = 'solange_80ans_connected_form_id_v1';
const CONNECTED_SHEET_ID_KEY = 'solange_80ans_connected_sheet_id_v1';

function formatFrenchDateTime(isoString: string): string {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function WorkspaceOrganizerPanel({
  onFormConnected,
}: WorkspaceOrganizerPanelProps) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'forms' | 'sheets'>('forms');

  // Forms state
  const [driveForms, setDriveForms] = useState<DriveFileSummary[]>([]);
  const [selectedForm, setSelectedForm] = useState<GoogleFormDetails | null>(null);
  const [responses, setResponses] = useState<ParsedFormResponse[]>([]);
  const [manualFormInput, setManualFormInput] = useState('');
  const [isLoadingForms, setIsLoadingForms] = useState(false);

  // Sheets state
  const [driveSheets, setDriveSheets] = useState<DriveFileSummary[]>([]);
  const [selectedSheet, setSelectedSheet] = useState<SpreadsheetSummary | null>(null);
  const [activeSheetTab, setActiveSheetTab] = useState<string>('');
  const [sheetRows, setSheetRows] = useState<string[][]>([]);
  const [isLoadingSheets, setIsLoadingSheets] = useState(false);

  // Feedback & explicit confirmation modal for every mutating Workspace API call
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingConfirmation, setPendingConfirmation] =
    useState<PendingConfirmation | null>(null);
  const [isExecutingAction, setIsExecutingAction] = useState(false);

  const loadFormDetailsAndResponses = useCallback(
    async (token: string, formId: string) => {
      setIsLoadingForms(true);
      setErrorMessage(null);
      try {
        const [details, formResponses] = await Promise.all([
          getGoogleForm(token, formId),
          getGoogleFormResponses(token, formId),
        ]);
        setSelectedForm(details);
        setResponses(formResponses);
        onFormConnected(details.responderUri, details.title);
        try {
          window.localStorage.setItem(CONNECTED_FORM_ID_KEY, details.formId);
        } catch {
          // Ignore storage quota errors
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Impossible de charger ce formulaire Google Forms.'
        );
      } finally {
        setIsLoadingForms(false);
      }
    },
    [onFormConnected]
  );

  const loadSheetDetailsAndValues = useCallback(
    async (token: string, spreadsheetId: string, preferredTab?: string) => {
      setIsLoadingSheets(true);
      setErrorMessage(null);
      try {
        const meta = await getSpreadsheetMetadata(token, spreadsheetId);
        setSelectedSheet(meta);
        const tabToRead =
          preferredTab && meta.sheetNames.includes(preferredTab)
            ? preferredTab
            : meta.sheetNames[0] || '';
        setActiveSheetTab(tabToRead);
        if (tabToRead) {
          const values = await readSheetValues(token, meta.spreadsheetId, tabToRead);
          setSheetRows(values);
        } else {
          setSheetRows([]);
        }
        try {
          window.localStorage.setItem(CONNECTED_SHEET_ID_KEY, meta.spreadsheetId);
        } catch {
          // Ignore storage quota errors
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Impossible de charger cette feuille Google Sheets.'
        );
      } finally {
        setIsLoadingSheets(false);
      }
    },
    []
  );

  const hydrateWorkspaceLists = useCallback(
    async (token: string) => {
      setIsLoadingForms(true);
      setIsLoadingSheets(true);
      setErrorMessage(null);
      try {
        const [formsList, sheetsList] = await Promise.all([
          listGoogleForms(token),
          listGoogleSheets(token),
        ]);
        setDriveForms(formsList);
        setDriveSheets(sheetsList);

        let savedFormId: string | null = null;
        let savedSheetId: string | null = null;
        try {
          savedFormId = window.localStorage.getItem(CONNECTED_FORM_ID_KEY);
          savedSheetId = window.localStorage.getItem(CONNECTED_SHEET_ID_KEY);
        } catch {
          // Ignore
        }

        if (savedFormId) {
          await loadFormDetailsAndResponses(token, savedFormId);
        }
        if (savedSheetId) {
          await loadSheetDetailsAndValues(token, savedSheetId);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Impossible de récupérer vos fichiers Google Workspace.'
        );
      } finally {
        setIsLoadingForms(false);
        setIsLoadingSheets(false);
      }
    },
    [loadFormDetailsAndResponses, loadSheetDetailsAndValues]
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser, token) => {
        setUser(authedUser);
        setAccessToken(token);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setNeedsAuth(true);
      }
    );
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setAccessToken(result.accessToken);
      setNeedsAuth(false);
      await hydrateWorkspaceLists(result.accessToken);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Connexion Google interrompue ou refusée.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
    setNeedsAuth(true);
    setDriveForms([]);
    setDriveSheets([]);
    setSelectedForm(null);
    setSelectedSheet(null);
    setResponses([]);
    setSheetRows([]);
    setStatusMessage(null);
    setErrorMessage(null);
  };

  const requireValidToken = (): string | null => {
    const token = accessToken || getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      setErrorMessage('Votre session Google a expiré. Veuillez vous reconnecter.');
      return null;
    }
    return token;
  };

  const buildExportDataset = (): { headers: string[]; rows: string[][] } => {
    if (!selectedForm) {
      return { headers: [], rows: [] };
    }
    const headers = [
      'Date de réponse',
      ...selectedForm.questions.map((q) => q.title),
    ];
    const rows = responses.map((resp) => [
      formatFrenchDateTime(resp.submittedAt),
      ...selectedForm.questions.map(
        (q) => resp.answersByQuestionId[q.questionId] || ''
      ),
    ]);
    return { headers, rows };
  };

  // Explicit confirmation dialog before creating a new Google Form
  const requestCreateRsvpForm = () => {
    const token = requireValidToken();
    if (!token) return;

    setPendingConfirmation({
      title: 'Créer un nouveau Google Form RSVP ?',
      description:
        "Un nouveau formulaire intitulé « Confirmation de présence — 80 ans Solange Christine DA SILVA » (avec les champs Nom, Téléphone, Présence, Étapes, Nombre de personnes et Message) sera créé dans votre compte Google Forms et lié automatiquement à l'enveloppe de confirmation.",
      confirmLabel: 'Créer le formulaire',
      onConfirm: async () => {
        const created = await createBirthdayRsvpForm(token);
        setSelectedForm(created);
        setResponses([]);
        onFormConnected(created.responderUri, created.title);
        try {
          window.localStorage.setItem(CONNECTED_FORM_ID_KEY, created.formId);
        } catch {
          // Ignore
        }
        const updatedList = await listGoogleForms(token);
        setDriveForms(updatedList);
        setStatusMessage(
          `Formulaire « ${created.title} » créé et relié à l'enveloppe.`
        );
      },
    });
  };

  // Explicit confirmation dialog before creating a new Google Sheet and writing responses
  const requestCreateSpreadsheetExport = () => {
    const token = requireValidToken();
    if (!token || !selectedForm) return;
    const { headers, rows } = buildExportDataset();

    setPendingConfirmation({
      title: 'Créer une feuille Google Sheets avec les réponses ?',
      description: `Un nouveau classeur Google Sheets intitulé « Invités — 80 ans Solange Christine DA SILVA » sera créé dans votre Google Drive avec l'en-tête et ${rows.length} réponse(s) issue(s) de « ${selectedForm.title} ».`,
      confirmLabel: 'Créer et exporter',
      onConfirm: async () => {
        const sheet = await createRsvpSpreadsheetAndExport(
          token,
          'Invités — 80 ans Solange Christine DA SILVA',
          headers,
          rows
        );
        setSelectedSheet(sheet);
        const firstTab = sheet.sheetNames[0] || '';
        setActiveSheetTab(firstTab);
        if (firstTab) {
          const values = await readSheetValues(token, sheet.spreadsheetId, firstTab);
          setSheetRows(values);
        }
        try {
          window.localStorage.setItem(CONNECTED_SHEET_ID_KEY, sheet.spreadsheetId);
        } catch {
          // Ignore
        }
        const updatedSheets = await listGoogleSheets(token);
        setDriveSheets(updatedSheets);
        setActiveTab('sheets');
        setStatusMessage(
          `Feuille « ${sheet.title} » créée avec ${rows.length} réponse(s).`
        );
      },
    });
  };

  // Explicit confirmation dialog before overwriting/syncing values into an existing Google Sheet tab
  const requestSyncToSelectedSheet = () => {
    const token = requireValidToken();
    if (!token || !selectedForm || !selectedSheet || !activeSheetTab) return;
    const { headers, rows } = buildExportDataset();

    setPendingConfirmation({
      title: `Mettre à jour l'onglet « ${activeSheetTab} » ?`,
      description: `Cette action va écrire l'en-tête et ${rows.length} réponse(s) du formulaire « ${selectedForm.title} » à partir de la cellule A1 dans l'onglet « ${activeSheetTab} » du classeur « ${selectedSheet.title} ». Les données existantes dans cette plage seront remplacées.`,
      confirmLabel: 'Confirmer la synchronisation',
      onConfirm: async () => {
        await exportRowsToExistingSheet(
          token,
          selectedSheet.spreadsheetId,
          activeSheetTab,
          headers,
          rows
        );
        const values = await readSheetValues(
          token,
          selectedSheet.spreadsheetId,
          activeSheetTab
        );
        setSheetRows(values);
        setStatusMessage(
          `${rows.length} réponse(s) synchronisée(s) vers « ${selectedSheet.title} » (${activeSheetTab}).`
        );
      },
    });
  };

  const handleConfirmPendingAction = async () => {
    if (!pendingConfirmation) return;
    setIsExecutingAction(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await pendingConfirmation.onConfirm();
      setPendingConfirmation(null);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "L'opération a échoué."
      );
      setPendingConfirmation(null);
    } finally {
      setIsExecutingAction(false);
    }
  };

  const handleManualFormLoad = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const token = requireValidToken();
    if (!token) return;
    const extracted = extractFormIdFromInput(manualFormInput);
    if (!extracted) return;
    await loadFormDetailsAndResponses(token, extracted);
    setManualFormInput('');
  };

  return (
    <div className="mt-8 w-full max-w-4xl mx-auto text-left rounded-3xl p-5 sm:p-8 bg-white/95 border border-[#C9A353]/35 shadow-xl shadow-[#0E2554]/8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#0E2452]/10">
        <div>
          <p className="font-serif text-xl sm:text-2xl font-semibold text-[#0E2452]">
            Google Forms &amp; Google Sheets
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#38558A]">
            Créez ou reliez votre formulaire de confirmation et suivez vos invités dans Google
            Sheets.
          </p>
        </div>

        {needsAuth ? (
          <GoogleSignInButton
            onClick={handleLogin}
            disabled={isLoggingIn}
            label={isLoggingIn ? 'Connexion...' : 'Sign in with Google'}
          />
        ) : (
          <div className="flex items-center gap-3 self-start sm:self-center">
            <div className="text-right min-w-0">
              <p className="text-xs font-semibold text-[#0E2452] truncate max-w-[180px]">
                {user?.displayName || 'Compte Google'}
              </p>
              <p className="text-[11px] text-[#4E6996] truncate max-w-[180px]">
                {user?.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-[#EEF4FC] hover:bg-[#DCE9FA] text-[#0E2452] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Déconnexion</span>
            </button>
          </div>
        )}
      </div>

      {/* Error & status banners */}
      {errorMessage && (
        <div
          role="alert"
          className="mt-4 flex items-start justify-between gap-3 rounded-xl px-4 py-3 bg-[#FEF2F2] border border-[#FECACA] text-xs sm:text-sm text-[#991B1B]"
        >
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            aria-label="Fermer le message d'erreur"
            className="shrink-0 p-1 hover:bg-[#FEE2E2] rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {statusMessage && (
        <div
          role="status"
          className="mt-4 flex items-start justify-between gap-3 rounded-xl px-4 py-3 bg-[#ECFDF5] border border-[#A7F3D0] text-xs sm:text-sm text-[#065F46]"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Fermer la notification"
            className="shrink-0 p-1 hover:bg-[#D1FAE5] rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Signed-out view */}
      {needsAuth ? (
        <div className="py-8 text-center">
          <p className="text-sm text-[#2A4370] max-w-md mx-auto leading-relaxed">
            Connectez votre compte Google pour créer le formulaire RSVP des 80 ans, relier
            automatiquement l&apos;enveloppe de confirmation, consulter les réponses et les
            exporter vers Google Sheets.
          </p>
        </div>
      ) : (
        <div className="mt-6">
          {/* Interactive Tab Switcher: Google Forms | Google Sheets */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EDF3FC]">
              <button
                type="button"
                onClick={() => setActiveTab('forms')}
                className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'forms'
                    ? 'bg-[#0F2C6B] text-[#FAF7F0] shadow-sm'
                    : 'text-[#284475] hover:text-[#0E2452]'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Google Forms</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('sheets')}
                className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'sheets'
                    ? 'bg-[#0F2C6B] text-[#FAF7F0] shadow-sm'
                    : 'text-[#284475] hover:text-[#0E2452]'
                }`}
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Google Sheets</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const token = requireValidToken();
                if (token) void hydrateWorkspaceLists(token);
              }}
              disabled={isLoadingForms || isLoadingSheets}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-[#F4F7FC] hover:bg-[#E7EFFA] text-[#173A7A] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  isLoadingForms || isLoadingSheets ? 'animate-spin' : ''
                }`}
              />
              <span>Actualiser</span>
            </button>
          </div>

          {/* TAB 1: GOOGLE FORMS */}
          {activeTab === 'forms' && (
            <div className="mt-6 space-y-6">
              {/* Create or Select Form Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl p-4 sm:p-5 bg-[#F8FAFE] border border-[#1B49B5]/15">
                  <p className="text-xs font-semibold text-[#163D8C] tracking-wide">
                    Créer le formulaire d&apos;anniversaire
                  </p>
                  <p className="mt-1 text-xs text-[#435E8D] leading-relaxed">
                    Génère automatiquement un Google Form prêt à partager pour les 80 ans et le
                    relie à l&apos;enveloppe.
                  </p>
                  <button
                    type="button"
                    onClick={requestCreateRsvpForm}
                    className="mt-4 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#0F2C6B] to-[#1B49B5] hover:brightness-110 text-[#FAF7F0] text-xs sm:text-sm font-medium shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#EBD397]" />
                    <span>Créer le Google Form RSVP</span>
                  </button>
                </div>

                <div className="rounded-2xl p-4 sm:p-5 bg-[#F8FAFE] border border-[#1B49B5]/15">
                  <p className="text-xs font-semibold text-[#163D8C] tracking-wide">
                    Choisir un Google Form existant
                  </p>

                  {driveForms.length > 0 ? (
                    <select
                      aria-label="Sélectionner un Google Form existant"
                      value={selectedForm?.formId || ''}
                      onChange={(e) => {
                        const token = requireValidToken();
                        if (token && e.target.value) {
                          void loadFormDetailsAndResponses(token, e.target.value);
                        }
                      }}
                      className="mt-2.5 w-full min-h-[44px] px-3 rounded-xl bg-white border border-[#C9A353]/50 text-xs sm:text-sm text-[#0E2042] focus:outline-none focus:border-[#1B49B5]"
                    >
                      <option value="">Sélectionner dans Google Drive...</option>
                      {driveForms.map((file) => (
                        <option key={file.id} value={file.id}>
                          {file.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p className="mt-2 text-xs text-[#546E9B]">
                      {isLoadingForms
                        ? 'Chargement de vos formulaires...'
                        : 'Aucun formulaire trouvé dans Drive.'}
                    </p>
                  )}

                  <form onSubmit={handleManualFormLoad} className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={manualFormInput}
                      onChange={(e) => setManualFormInput(e.target.value)}
                      placeholder="Ou coller un ID / lien Google Form..."
                      aria-label="ID ou lien Google Form"
                      className="flex-1 min-w-0 min-h-[40px] px-3 rounded-xl bg-white border border-[#0E2452]/15 text-xs text-[#0E2042] placeholder:text-[#7A90B8] focus:outline-none focus:border-[#1B49B5]"
                    />
                    <button
                      type="submit"
                      className="min-h-[40px] px-3.5 rounded-xl bg-[#0F2C6B] hover:bg-[#163D8C] text-[#FAF7F0] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Charger
                    </button>
                  </form>
                </div>
              </div>

              {/* Active Connected Form & Responses Table */}
              {selectedForm && (
                <div className="rounded-2xl p-5 bg-[#FAF7F0]/80 border border-[#C9A353]/40">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#C9A353]/25">
                    <div>
                      <p className="font-serif text-xl font-semibold text-[#0E2452]">
                        {selectedForm.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#3C588B] tabular-nums">
                        {responses.length} réponse{responses.length > 1 ? 's' : ''} enregistrée
                        {responses.length > 1 ? 's' : ''} · Relié à l&apos;enveloppe
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={selectedForm.responderUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-white hover:bg-[#EEF4FC] text-[#0F2C6B] text-xs font-medium border border-[#0F2C6B]/20 whitespace-nowrap shrink-0"
                      >
                        <span>Ouvrir le formulaire</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={requestCreateSpreadsheetExport}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-gradient-to-r from-[#C9A353] to-[#E5C882] hover:brightness-105 text-[#08152E] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        <span>Exporter vers Google Sheets</span>
                      </button>
                    </div>
                  </div>

                  {responses.length === 0 ? (
                    <p className="py-6 text-center text-xs sm:text-sm text-[#4A6491]">
                      Aucune réponse reçue pour le moment. Partagez l&apos;invitation : les
                      confirmations apparaîtront ici automatiquement.
                    </p>
                  ) : (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-[#0E2452]/15 text-[#163D8C]">
                            <th className="py-2.5 pr-4 font-semibold whitespace-nowrap">Date</th>
                            {selectedForm.questions.map((q) => (
                              <th key={q.questionId} className="py-2.5 pr-4 font-semibold">
                                {q.title}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#0E2452]/10 text-[#132952]">
                          {responses.map((resp) => (
                            <tr key={resp.responseId}>
                              <td className="py-2.5 pr-4 whitespace-nowrap text-[#4B6696] tabular-nums">
                                {formatFrenchDateTime(resp.submittedAt)}
                              </td>
                              {selectedForm.questions.map((q) => (
                                <td key={q.questionId} className="py-2.5 pr-4">
                                  {resp.answersByQuestionId[q.questionId] || '—'}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: GOOGLE SHEETS */}
          {activeTab === 'sheets' && (
            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl p-4 sm:p-5 bg-[#F8FAFE] border border-[#1B49B5]/15">
                  <p className="text-xs font-semibold text-[#163D8C] tracking-wide">
                    Choisir une feuille Google Sheets
                  </p>
                  {driveSheets.length > 0 ? (
                    <select
                      aria-label="Sélectionner un classeur Google Sheets"
                      value={selectedSheet?.spreadsheetId || ''}
                      onChange={(e) => {
                        const token = requireValidToken();
                        if (token && e.target.value) {
                          void loadSheetDetailsAndValues(token, e.target.value);
                        }
                      }}
                      className="mt-2.5 w-full min-h-[44px] px-3 rounded-xl bg-white border border-[#C9A353]/50 text-xs sm:text-sm text-[#0E2042] focus:outline-none focus:border-[#1B49B5]"
                    >
                      <option value="">Sélectionner un classeur...</option>
                      {driveSheets.map((file) => (
                        <option key={file.id} value={file.id}>
                          {file.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p className="mt-2 text-xs text-[#546E9B]">
                      {isLoadingSheets
                        ? 'Chargement de vos classeurs...'
                        : 'Aucun classeur Google Sheets trouvé.'}
                    </p>
                  )}

                  {selectedSheet && selectedSheet.sheetNames.length > 0 && (
                    <div className="mt-3">
                      <label
                        htmlFor="sheet-tab-select"
                        className="block text-[11px] font-medium text-[#476394]"
                      >
                        Onglet du classeur
                      </label>
                      <select
                        id="sheet-tab-select"
                        value={activeSheetTab}
                        onChange={(e) => {
                          const token = requireValidToken();
                          const nextTab = e.target.value;
                          setActiveSheetTab(nextTab);
                          if (token && nextTab) {
                            void loadSheetDetailsAndValues(
                              token,
                              selectedSheet.spreadsheetId,
                              nextTab
                            );
                          }
                        }}
                        className="mt-1 w-full min-h-[40px] px-3 rounded-xl bg-white border border-[#0E2452]/15 text-xs text-[#0E2042]"
                      >
                        {selectedSheet.sheetNames.map((tabName) => (
                          <option key={tabName} value={tabName}>
                            {tabName}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl p-4 sm:p-5 bg-[#F8FAFE] border border-[#1B49B5]/15 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#163D8C] tracking-wide">
                      Synchroniser les réponses Google Forms
                    </p>
                    <p className="mt-1 text-xs text-[#435E8D] leading-relaxed">
                      {selectedForm
                        ? `Formulaire actif : « ${selectedForm.title} » (${responses.length} réponse(s)).`
                        : "Sélectionnez ou créez d'abord un Google Form dans l'onglet Google Forms."}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={!selectedForm}
                      onClick={requestCreateSpreadsheetExport}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#0F2C6B] to-[#1B49B5] hover:brightness-110 disabled:opacity-45 text-[#FAF7F0] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#EBD397]" />
                      <span>Créer un nouveau Sheet</span>
                    </button>

                    {selectedSheet && activeSheetTab && (
                      <button
                        type="button"
                        disabled={!selectedForm}
                        onClick={requestSyncToSelectedSheet}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#C9A353] to-[#E5C882] hover:brightness-105 disabled:opacity-45 text-[#08152E] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Table2 className="w-4 h-4" />
                        <span>Synchroniser ici</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Active Sheet Table Preview */}
              {selectedSheet && (
                <div className="rounded-2xl p-5 bg-[#FAF7F0]/80 border border-[#C9A353]/40">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#C9A353]/25">
                    <div>
                      <p className="font-serif text-xl font-semibold text-[#0E2452]">
                        {selectedSheet.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#3C588B] tabular-nums">
                        Onglet : {activeSheetTab || '—'} · {Math.max(0, sheetRows.length - 1)}{' '}
                        ligne(s) de données
                      </p>
                    </div>
                    <a
                      href={selectedSheet.spreadsheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-white hover:bg-[#EEF4FC] text-[#0F2C6B] text-xs font-medium border border-[#0F2C6B]/20 whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      <span>Ouvrir dans Google Sheets</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {sheetRows.length === 0 ? (
                    <p className="py-6 text-center text-xs sm:text-sm text-[#4A6491]">
                      Cet onglet est actuellement vide.
                    </p>
                  ) : (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-[#0E2452]/15 text-[#163D8C]">
                            {sheetRows[0].map((header, idx) => (
                              <th key={`${header}-${idx}`} className="py-2.5 pr-4 font-semibold">
                                {header || `Colonne ${idx + 1}`}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#0E2452]/10 text-[#132952]">
                          {sheetRows.slice(1).map((row, rowIdx) => (
                            <tr key={`row-${rowIdx}`}>
                              {sheetRows[0].map((_, colIdx) => (
                                <td key={`cell-${rowIdx}-${colIdx}`} className="py-2.5 pr-4">
                                  {row[colIdx] || '—'}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mandatory Explicit Confirmation Dialog for all Workspace write/create operations */}
      {pendingConfirmation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="workspace-confirm-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#061024]/70 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl p-6 bg-[#FAF7F0] border border-[#C9A353]/60 shadow-2xl text-left">
            <h3
              id="workspace-confirm-title"
              className="font-serif text-2xl font-semibold text-[#0E2452]"
            >
              {pendingConfirmation.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#253D69]">
              {pendingConfirmation.description}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={isExecutingAction}
                onClick={() => setPendingConfirmation(null)}
                className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-[#EEF4FC] text-[#1A3360] text-sm font-medium border border-[#0E2452]/15 transition-colors cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={isExecutingAction}
                onClick={handleConfirmPendingAction}
                className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#0F2C6B] to-[#1B49B5] hover:brightness-110 disabled:opacity-60 text-[#FAF7F0] text-sm font-medium shadow-md transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                {isExecutingAction ? 'En cours...' : pendingConfirmation.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
