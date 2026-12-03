import { randomInt } from "node:crypto";

const CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const CODE_LENGTH = 6;

function generateReferenceCode(prefix: string): string {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const dateStamp = `${month}${day}`;

    let suffix = "";

    for (let i = 0; i < CODE_LENGTH; i++) {
        suffix += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
    }

    return `${prefix}-${dateStamp}-${suffix}`;
}

export function generateQuotationCode(): string {
    return generateReferenceCode("QTN");
}

export function generateProposalCode(): string {
    return generateReferenceCode("PRP");
}

export function generateTransactionId(): string {
    return generateReferenceCode("TXN");
}
