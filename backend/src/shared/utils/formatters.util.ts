export function formatInrCurrency(amount: number): string {
    return `INR ${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatReportDateTime(date: Date | string): string {
    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
}

export function formatReportDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}
