import {
  AssessmentResponse,
  IncidentId,
  IncidentsApiResponse,
  Language,
  LanguagesApiResponse,
  QuestionnaireAnswers,
  VoiceIntakeApiResponse,
} from '../types';

const DEFAULT_API_BASE_URL = 'http://localhost:5000/api';

export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  if (typeof configured === 'string' && configured.trim().length > 0) {
    return configured.trim().replace(/\/+$/, '');
  }
  return import.meta.env.PROD ? '/api' : DEFAULT_API_BASE_URL;
}

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 0, code = 'NETWORK_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function requestJson<T>(
  path: string,
  options: RequestInit & { timeoutMs?: number } = {}
): Promise<T> {
  const { timeoutMs = 10000, headers, ...fetchOptions } = options;
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${getApiBaseUrl()}${path}`, {
      ...fetchOptions,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      signal: controller.signal,
    });

    let payload: Record<string, unknown> | null = null;
    try {
      payload = (await response.json()) as Record<string, unknown>;
    } catch {
      payload = null;
    }

    if (!response.ok) {
      const errorMessage =
        typeof payload?.error === 'string' && payload.error.trim().length > 0
          ? payload.error
          : `Request failed with status ${response.status}`;
      const errorCode =
        typeof payload?.code === 'string' ? payload.code : 'API_ERROR';
      throw new ApiError(errorMessage, response.status, errorCode);
    }

    if (!payload) {
      throw new ApiError('Empty response from backend.', response.status, 'INVALID_RESPONSE');
    }

    return payload as unknown as T;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('The backend request timed out. Please try again.', 0, 'TIMEOUT');
    }
    throw new ApiError(
      'Unable to reach the SAHAYA backend service. Please make sure the backend server is running.',
      0,
      'BACKEND_UNAVAILABLE'
    );
  } finally {
    globalThis.clearTimeout(timer);
  }
}

export async function checkBackendHealth(): Promise<{ success: boolean; message: string }> {
  return requestJson('/health', { method: 'GET', timeoutMs: 4000 });
}

export async function fetchLanguages(): Promise<LanguagesApiResponse> {
  return requestJson('/languages', { method: 'GET', timeoutMs: 5000 });
}

export async function fetchIncidents(language: Language): Promise<IncidentsApiResponse> {
  const params = new URLSearchParams({ language });
  return requestJson(`/incidents?${params.toString()}`, { method: 'GET', timeoutMs: 6000 });
}

export async function submitAssessment(params: {
  incidentId: IncidentId;
  answers: QuestionnaireAnswers;
  language: Language;
}): Promise<AssessmentResponse> {
  return requestJson('/assess', {
    method: 'POST',
    body: JSON.stringify(params),
    timeoutMs: 8000,
  });
}

export async function submitVoiceIntake(params: {
  transcript: string;
  language: Language;
}): Promise<VoiceIntakeApiResponse> {
  return requestJson('/voice-intake', {
    method: 'POST',
    body: JSON.stringify(params),
    timeoutMs: 18000,
  });
}
