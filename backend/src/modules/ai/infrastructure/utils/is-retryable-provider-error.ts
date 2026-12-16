const TRANSIENT_STATUS_CODES = new Set([408, 500, 502, 503, 504]);

const NETWORK_ERROR_CODES = new Set([
    "ECONNRESET",
    "ECONNREFUSED",
    "ETIMEDOUT",
    "ECONNABORTED",
    "EAI_AGAIN",
    "UND_ERR_CONNECT_TIMEOUT",
    "UND_ERR_HEADERS_TIMEOUT",
]);

const NETWORK_ERROR_NAMES = new Set([
    "APIConnectionError",
    "APIConnectionTimeoutError",
    "TimeoutError",
    "AbortError",
]);

export function isModelNotFoundError(error: unknown): boolean {
    return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

export function isRateLimitError(error: unknown): boolean {
    return typeof error === "object" && error !== null && "status" in error && error.status === 429;
}

export function isTransientProviderError(error: unknown): boolean {
    // Ensure the error is an object.
    if (typeof error !== "object" || error === null) return false;

    const providerError = error as { status?: unknown; code?: unknown; name?: unknown; cause?: unknown };

    // Check temporary HTTP errors (408, 500, etc.).
    if (typeof providerError.status === "number" && TRANSIENT_STATUS_CODES.has(providerError.status)) return true;

    // Check network connection errors.
    if (typeof providerError.code === "string" && NETWORK_ERROR_CODES.has(providerError.code)) return true;

    // Check SDK connection and timeout errors.
    if (typeof providerError.name === "string" && NETWORK_ERROR_NAMES.has(providerError.name)) return true;

    // Check network errors wrapped inside another error.
    const cause = providerError.cause;

    return typeof cause === "object" && cause !== null && "code" in cause && typeof cause.code === "string" && NETWORK_ERROR_CODES.has(cause.code);
}
