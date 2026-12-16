export const cleanMarkdown = (content: string): string => {
    return content
        // Normalize line endings
        .replace(/\r\n?/g, "\n")

        // Remove bold and italic formatting
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/__(.*?)__/g, "$1")
        .replace(/\*(.*?)\*/g, "$1")
        .replace(/_(.*?)_/g, "$1")

        // Remove strikethrough formatting
        .replace(/~~(.*?)~~/g, "$1")

        // Remove inline and fenced code markers, keeping code
        .replace(/```[a-zA-Z]*\n?/g, "")
        .replace(/`([^`]+)`/g, "$1")

        // Keep link text and its URL
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1 ($2)")

        // Remove blockquote markers, keeping their content
        .replace(/^>\s?/gm, "")

        // Remove horizontal separators
        .replace(/^[-*_]{3,}\s*$/gm, "")

        // Clean unnecessary whitespace
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
};