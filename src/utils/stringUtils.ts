/**
 * Converts a snake_case string to Title Case.
 * Example: "recipient_email" -> "Recipient Email"
 * @param str The string to convert
 * @returns The formatted string
 */
export const formatLabel = (str: string): string => {
    if (!str) return '';
    return str.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
};
