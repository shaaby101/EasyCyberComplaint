const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export class GroqProviderError extends Error {
  constructor(message, { code = 'VOICE_PROVIDER_UNAVAILABLE', statusCode = 503 } = {}) {
    super(message);
    this.name = 'GroqProviderError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

export function isGroqConfigured() {
  const key = process.env.GROQ_API_KEY?.trim();
  return Boolean(key && key !== 'your_groq_api_key_here');
}

export function getGroqCredentialDiagnostics(source = 'unknown') {
  const rawKey = process.env.GROQ_API_KEY;
  const key = rawKey?.trim() ?? '';

  return {
    loaded: key.length > 0,
    source,
    length: rawKey?.length ?? 0,
    trimmedLength: key.length,
    hasOuterWhitespace: rawKey !== undefined && rawKey !== key,
    hasInternalWhitespace: /\s/.test(key),
    hasGroqPrefix: key.startsWith('gsk_'),
  };
}

function providerHttpError(status) {
  if (status === 401 || status === 403) {
    return new GroqProviderError(`Groq rejected API credentials (HTTP ${status}).`, {
      code: 'VOICE_PROVIDER_AUTH_ERROR',
      statusCode: 502,
    });
  }

  if (status === 400 || status === 404) {
    return new GroqProviderError(`Groq rejected the model or request (HTTP ${status}).`, {
      code: 'VOICE_PROVIDER_MODEL_ERROR',
      statusCode: 502,
    });
  }

  if (status === 429) {
    return new GroqProviderError('Groq rate limit or quota reached (HTTP 429).', {
      code: 'VOICE_PROVIDER_RATE_LIMITED',
      statusCode: 429,
    });
  }

  if (status >= 500) {
    return new GroqProviderError(`Groq service error (HTTP ${status}).`, {
      code: 'VOICE_PROVIDER_UNAVAILABLE',
      statusCode: 503,
    });
  }

  return new GroqProviderError(`Groq rejected the request (HTTP ${status}).`, {
    code: 'VOICE_PROVIDER_REQUEST_ERROR',
    statusCode: 502,
  });
}

/**
 * Calls Groq Chat Completions API requesting strict JSON output.
 * Accepts an optional fetchImpl for deterministic unit testing.
 */
export async function callGroqJson({
  messages,
  model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
  timeoutMs = Number(process.env.GROQ_TIMEOUT_MS) || 15000,
  fetchImpl = globalThis.fetch,
}) {
  if (!isGroqConfigured()) {
    throw new GroqProviderError('GROQ_API_KEY is not configured.', {
      code: 'VOICE_PROVIDER_UNAVAILABLE',
      statusCode: 503,
    });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY.trim()}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.1,
        max_tokens: 900,
        response_format: { type: 'json_object' },
        messages,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw providerHttpError(response.status);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (typeof content !== 'string' || !content.trim()) {
      throw new GroqProviderError('Groq API returned an empty completion.', {
        code: 'VOICE_INVALID_RESPONSE',
        statusCode: 502,
      });
    }

    try {
      return JSON.parse(content);
    } catch {
      throw new GroqProviderError('Groq API returned malformed JSON.', {
        code: 'VOICE_INVALID_RESPONSE',
        statusCode: 502,
      });
    }
  } catch (err) {
    if (err instanceof GroqProviderError) {
      throw err;
    }
    if (err?.name === 'AbortError') {
      throw new GroqProviderError('Groq API request timed out.', {
        code: 'VOICE_PROVIDER_TIMEOUT',
        statusCode: 504,
      });
    }
    throw new GroqProviderError('Failed to reach Groq API due to a network error.', {
      code: 'VOICE_PROVIDER_NETWORK_ERROR',
      statusCode: 503,
    });
  } finally {
    clearTimeout(timer);
  }
}
