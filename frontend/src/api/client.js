/**
 * HTTP client for the Shitozu API.
 *
 * Front end and back end are deployed on the same origin, so every path here
 * is relative. In production the reverse proxy routes /api to the Python
 * service; in development Vite's proxy does the same (see vite.config.js).
 * Because of that there is no CORS configuration on either side.
 */

const API_BASE_PATH = "/api";
const DEFAULT_TIMEOUT_MS = 10_000;

/**
 * Thrown when the server answered but the status was not successful.
 *
 * fetch() resolves for 404 and 500 — it only rejects on network-level
 * failures — so every response has to be checked explicitly. Without this,
 * a 500 returning an HTML error page surfaces as a JSON parse error that
 * says nothing about what actually went wrong.
 */
export class HttpError extends Error {
  constructor(response, body) {
    super(`HTTP ${response.status} ${response.statusText}`);
    this.name = "HttpError";
    this.status = response.status;
    this.body = body;
  }
}

/** True when the request failed because it was deliberately cancelled. */
export function isAbortError(error) {
  return error?.name === "AbortError";
}

function buildSignal(callerSignal, timeoutMs) {
  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  return callerSignal
    ? AbortSignal.any([callerSignal, timeoutSignal])
    : timeoutSignal;
}

/**
 * Send a request and parse the JSON response.
 *
 * @param {string} path            Path below /api, beginning with a slash.
 * @param {object} [options]
 * @param {string} [options.method]
 * @param {object} [options.body]      Serialised as JSON when present.
 * @param {AbortSignal} [options.signal]
 * @param {number} [options.timeoutMs]
 * @returns {Promise<unknown>} Parsed body, or null for 204 No Content.
 */
export async function requestJson(
  path,
  { method = "GET", body, signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {},
) {
  const hasJsonBody = body !== undefined;

  const response = await fetch(`${API_BASE_PATH}${path}`, {
    method,
    headers: {
      Accept: "application/json",
      ...(hasJsonBody && { "Content-Type": "application/json" }),
    },
    body: hasJsonBody ? JSON.stringify(body) : undefined,
    // Same origin, so session cookies are sent without extra configuration.
    credentials: "same-origin",
    signal: buildSignal(signal, timeoutMs),
  });

  if (!response.ok) {
    // Read the server's error detail, but never let a failure to read it
    // hide the status code we already know.
    const detail = await response.text().catch(() => "");
    throw new HttpError(response, detail);
  }

  return response.status === 204 ? null : response.json();
}
