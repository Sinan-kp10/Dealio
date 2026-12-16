export interface IPdfService {
    generateBuffer(render: (doc: PDFKit.PDFDocument) => void, options?: PDFKit.PDFDocumentOptions): Promise<Buffer>;
}
