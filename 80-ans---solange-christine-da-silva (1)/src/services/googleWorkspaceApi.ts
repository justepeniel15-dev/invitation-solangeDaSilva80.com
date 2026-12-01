export interface DriveFileSummary {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export interface FormQuestionInfo {
  questionId: string;
  title: string;
}

export interface GoogleFormDetails {
  formId: string;
  title: string;
  description: string;
  responderUri: string;
  linkedSheetId?: string;
  questions: FormQuestionInfo[];
}

export interface ParsedFormResponse {
  responseId: string;
  submittedAt: string;
  answersByQuestionId: Record<string, string>;
}

export interface SpreadsheetSummary {
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
  sheetNames: string[];
}

interface GoogleApiErrorPayload {
  error?: {
    message?: string;
    code?: number;
  };
}

async function googleFetch<T>(
  url: string,
  accessToken: string,
  init: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers ?? {}),
    },
  });

  const data = (await response.json().catch(() => ({}))) as T & GoogleApiErrorPayload;
  if (!response.ok) {
    const message =
      data?.error?.message || `Erreur Google API (${response.status})`;
    throw new Error(message);
  }
  return data;
}

export function extractFormIdFromInput(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/\/forms\/d\/(?:e\/)?([a-zA-Z0-9_-]+)/);
  if (match?.[1]) {
    return match[1];
  }
  return trimmed;
}

export async function listGoogleForms(
  accessToken: string
): Promise<DriveFileSummary[]> {
  const query = encodeURIComponent(
    "mimeType='application/vnd.google-apps.form' and trashed=false"
  );
  const fields = encodeURIComponent('files(id,name,modifiedTime,webViewLink)');
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=20`;
  const data = await googleFetch<{ files?: DriveFileSummary[] }>(url, accessToken);
  return data.files ?? [];
}

export async function listGoogleSheets(
  accessToken: string
): Promise<DriveFileSummary[]> {
  const query = encodeURIComponent(
    "mimeType='application/vnd.google-apps.spreadsheet' and trashed=false"
  );
  const fields = encodeURIComponent('files(id,name,modifiedTime,webViewLink)');
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=20`;
  const data = await googleFetch<{ files?: DriveFileSummary[] }>(url, accessToken);
  return data.files ?? [];
}

interface RawGoogleForm {
  formId: string;
  info?: {
    title?: string;
    documentTitle?: string;
    description?: string;
  };
  responderUri?: string;
  linkedSheetId?: string;
  items?: Array<{
    title?: string;
    questionItem?: {
      question?: {
        questionId?: string;
      };
    };
  }>;
}

export async function getGoogleForm(
  accessToken: string,
  formId: string
): Promise<GoogleFormDetails> {
  const safeFormId = encodeURIComponent(formId.trim());
  const raw = await googleFetch<RawGoogleForm>(
    `https://forms.googleapis.com/v1/forms/${safeFormId}`,
    accessToken
  );

  const questions: FormQuestionInfo[] = [];
  for (const item of raw.items ?? []) {
    const qId = item.questionItem?.question?.questionId;
    if (qId) {
      questions.push({
        questionId: qId,
        title: item.title || 'Question',
      });
    }
  }

  return {
    formId: raw.formId,
    title: raw.info?.title || raw.info?.documentTitle || 'Formulaire Google Forms',
    description: raw.info?.description || '',
    responderUri:
      raw.responderUri || `https://docs.google.com/forms/d/${safeFormId}/viewform`,
    linkedSheetId: raw.linkedSheetId,
    questions,
  };
}

interface RawFormResponsesPayload {
  responses?: Array<{
    responseId?: string;
    lastSubmittedTime?: string;
    createTime?: string;
    answers?: Record<
      string,
      {
        textAnswers?: {
          answers?: Array<{ value?: string }>;
        };
      }
    >;
  }>;
}

export async function getGoogleFormResponses(
  accessToken: string,
  formId: string
): Promise<ParsedFormResponse[]> {
  const safeFormId = encodeURIComponent(formId.trim());
  const raw = await googleFetch<RawFormResponsesPayload>(
    `https://forms.googleapis.com/v1/forms/${safeFormId}/responses`,
    accessToken
  );

  return (raw.responses ?? []).map((resp) => {
    const answersByQuestionId: Record<string, string> = {};
    for (const [questionId, answerObj] of Object.entries(resp.answers ?? {})) {
      const values = (answerObj.textAnswers?.answers ?? [])
        .map((entry) => entry.value ?? '')
        .filter(Boolean);
      answersByQuestionId[questionId] = values.join(', ');
    }

    return {
      responseId: resp.responseId || crypto.randomUUID(),
      submittedAt: resp.lastSubmittedTime || resp.createTime || '',
      answersByQuestionId,
    };
  });
}

export async function createBirthdayRsvpForm(
  accessToken: string
): Promise<GoogleFormDetails> {
  const created = await googleFetch<RawGoogleForm>(
    'https://forms.googleapis.com/v1/forms',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        info: {
          title: 'Confirmation de présence — 80 ans Solange Christine DA SILVA',
          documentTitle: '80 ans Solange Christine DA SILVA — RSVP',
        },
      }),
    }
  );

  const safeFormId = encodeURIComponent(created.formId.trim());

  await googleFetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        requests: [
          {
            updateFormInfo: {
              info: {
                description:
                  "Célébration du 80e anniversaire de naissance de Solange Christine DA SILVA — Le samedi 19 décembre 2026 (Messe à 11H00 à la paroisse Bon Pasteur de la Riviera 3, Déjeuner à 12H00 à l'Espace Belavida Events).",
              },
              updateMask: 'description',
            },
          },
          {
            createItem: {
              item: {
                title: 'Nom et prénom',
                questionItem: {
                  question: {
                    required: true,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 0 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Numéro de téléphone',
                questionItem: {
                  question: {
                    required: true,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 1 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Confirmez-vous votre présence ?',
                questionItem: {
                  question: {
                    required: true,
                    choiceQuestion: {
                      type: 'RADIO',
                      options: [
                        { value: 'Oui, je serai présent(e)' },
                        { value: 'Non, je ne pourrai malheureusement pas venir' },
                      ],
                    },
                  },
                },
              },
              location: { index: 2 },
            },
          },
          {
            createItem: {
              item: {
                title: 'À quelles étapes participerez-vous ?',
                questionItem: {
                  question: {
                    required: false,
                    choiceQuestion: {
                      type: 'CHECKBOX',
                      options: [
                        { value: "11H00 — Messe d'action de grâce (Paroisse Bon Pasteur, Riviera 3)" },
                        { value: '12H00 — Déjeuner (Espace Belavida Events, Riviera Faya)' },
                      ],
                    },
                  },
                },
              },
              location: { index: 3 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Nombre de personnes (vous compris)',
                questionItem: {
                  question: {
                    required: false,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 4 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Un mot pour Solange Christine DA SILVA',
                questionItem: {
                  question: {
                    required: false,
                    textQuestion: { paragraph: true },
                  },
                },
              },
              location: { index: 5 },
            },
          },
        ],
      }),
    }
  );

  return getGoogleForm(accessToken, created.formId);
}

interface RawSpreadsheetMeta {
  spreadsheetId: string;
  spreadsheetUrl?: string;
  properties?: {
    title?: string;
  };
  sheets?: Array<{
    properties?: {
      title?: string;
    };
  }>;
}

export async function getSpreadsheetMetadata(
  accessToken: string,
  spreadsheetId: string
): Promise<SpreadsheetSummary> {
  const safeId = encodeURIComponent(spreadsheetId.trim());
  const fields = encodeURIComponent(
    'spreadsheetId,spreadsheetUrl,properties.title,sheets.properties.title'
  );
  const raw = await googleFetch<RawSpreadsheetMeta>(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}?fields=${fields}`,
    accessToken
  );

  const sheetNames = (raw.sheets ?? [])
    .map((sheet) => sheet.properties?.title)
    .filter((name): name is string => Boolean(name));

  return {
    spreadsheetId: raw.spreadsheetId,
    title: raw.properties?.title || 'Feuille Google Sheets',
    spreadsheetUrl:
      raw.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${safeId}/edit`,
    sheetNames,
  };
}

function escapeSheetTitle(sheetTitle: string): string {
  return `'${sheetTitle.replace(/'/g, "''")}'`;
}

export async function readSheetValues(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string
): Promise<string[][]> {
  const safeId = encodeURIComponent(spreadsheetId.trim());
  const safeRange = encodeURIComponent(`${escapeSheetTitle(sheetTitle)}!A1:Z200`);
  const data = await googleFetch<{ values?: string[][] }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${safeRange}`,
    accessToken
  );
  return data.values ?? [];
}

export async function createRsvpSpreadsheetAndExport(
  accessToken: string,
  title: string,
  headers: string[],
  rows: string[][]
): Promise<SpreadsheetSummary> {
  const created = await googleFetch<RawSpreadsheetMeta>(
    'https://sheets.googleapis.com/v4/spreadsheets',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        properties: { title },
        sheets: [{ properties: { title: 'Confirmations' } }],
      }),
    }
  );

  const targetSheetName =
    created.sheets?.[0]?.properties?.title || 'Confirmations';

  await exportRowsToExistingSheet(
    accessToken,
    created.spreadsheetId,
    targetSheetName,
    headers,
    rows
  );

  return getSpreadsheetMetadata(accessToken, created.spreadsheetId);
}

export async function exportRowsToExistingSheet(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  headers: string[],
  rows: string[][]
): Promise<void> {
  const safeId = encodeURIComponent(spreadsheetId.trim());
  const safeRange = encodeURIComponent(`${escapeSheetTitle(sheetTitle)}!A1`);
  const allValues = [headers, ...rows];

  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${safeRange}?valueInputOption=USER_ENTERED`,
    accessToken,
    {
      method: 'PUT',
      body: JSON.stringify({
        majorDimension: 'ROWS',
        values: allValues,
      }),
    }
  );
}
