const RETRYABLE_STATUS_CODES = new Set([
    404,
    408,
    429,
    500,
    502,
    503,
    504,
]);

export function isRetryableProviderError(error: unknown): boolean {
    if (typeof error !== "object" || error === null || !("status" in error)) {
        return false;
    }

    return typeof error.status === "number" && RETRYABLE_STATUS_CODES.has(error.status);
}
