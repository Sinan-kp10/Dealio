import PDFDocument from "pdfkit";
import { IPdfService } from "../../shared/interfaces/IPdfService";

export class PdfService implements IPdfService {
    generateBuffer = (render: (doc: PDFKit.PDFDocument) => void, options?: PDFKit.PDFDocumentOptions): Promise<Buffer> => {
        return new Promise((resolve, reject) => {
            const doc = new PDFDocument({
                size: "A4",
                margin: 48,
                bufferPages: true,
                ...options,
            });

            const chunks: Buffer[] = [];

            doc.on("data", (chunk: Buffer) => chunks.push(chunk));
            doc.on("end", () => resolve(Buffer.concat(chunks)));
            doc.on("error", (err: Error) => reject(err));

            try {
                render(doc);
                doc.end();
            } catch (error) {
                reject(error);
            }
        });
    };
}
