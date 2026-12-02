export function formatCount(count: number): string {
    return count > 0 && count < 10 ? String(count).padStart(2, "0") : String(count);
}
