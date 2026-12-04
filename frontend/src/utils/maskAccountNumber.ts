export function maskAccountNumber(accountNumber?: string | null): string {
    if (!accountNumber) return "";
    const cleaned = accountNumber.replace(/\s+/g, "");
    if (cleaned.length <= 4) return cleaned;
    const lastFour = cleaned.slice(-4);
    return `•••• •••• ${lastFour}`;
}
