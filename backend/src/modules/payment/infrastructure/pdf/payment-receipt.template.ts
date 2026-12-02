import { PaymentReceiptDataDto } from "../../application/dto/payment-receipt.dto";

function formatPdfCurrency(amount: number): string {
    return `INR ${Math.round(amount).toLocaleString("en-IN")}`;
}

function formatPdfDate(isoDate: string): string {
    return new Date(isoDate).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
}

export function renderPaymentReceiptPdf(
    doc: PDFKit.PDFDocument,
    receipt: PaymentReceiptDataDto
): void {
    const pageWidth = 595.28;
    const margin = 44;
    const width = pageWidth - margin * 2;

    doc.rect(0, 0, pageWidth, 94).fill("#244673");

    doc.fillColor("#FFFFFF").font("Helvetica-Bold").fontSize(22).text("DEALIO", margin, 26);
    doc
        .fillColor("#CBD5E1")
        .font("Helvetica")
        .fontSize(9.5)
        .text("Official Payment Receipt", margin, 53);

    doc
        .fillColor("#CBD5E1")
        .font("Helvetica-Bold")
        .fontSize(8)
        .text("PAYMENT REFERENCE", margin + width - 210, 32, { width: 210, align: "right" });
    doc
        .fillColor("#FFFFFF")
        .font("Helvetica-Bold")
        .fontSize(12)
        .text(receipt.transactionCode, margin + width - 210, 46, { width: 210, align: "right" });

    const partyTop = 122;
    const colWidth = (width - 28) / 2;

    doc
        .fillColor("#64748B")
        .font("Helvetica-Bold")
        .fontSize(8)
        .text("BILLED TO", margin, partyTop);
    doc
        .fillColor("#0F1D2F")
        .font("Helvetica-Bold")
        .fontSize(11.5)
        .text(receipt.customerName, margin, partyTop + 15, { width: colWidth });
    doc
        .fillColor("#475569")
        .font("Helvetica")
        .fontSize(9.5)
        .text(receipt.customerEmail, margin, partyTop + 32, { width: colWidth });

    const rightPartyX = margin + colWidth + 28;
    doc
        .fillColor("#64748B")
        .font("Helvetica-Bold")
        .fontSize(8)
        .text("PAID TO", rightPartyX, partyTop);
    doc
        .fillColor("#0F1D2F")
        .font("Helvetica-Bold")
        .fontSize(11.5)
        .text(receipt.enterpriseName, rightPartyX, partyTop + 15, { width: colWidth });
    if (receipt.enterpriseEmail) {
        doc
            .fillColor("#475569")
            .font("Helvetica")
            .fontSize(9.5)
            .text(receipt.enterpriseEmail, rightPartyX, partyTop + 32, { width: colWidth });
    }

    doc
        .moveTo(margin, 182)
        .lineTo(margin + width, 182)
        .strokeColor("#E2E8F0")
        .lineWidth(0.75)
        .stroke();

    const itemCardTop = 204;
    doc.roundedRect(margin, itemCardTop, width, 146, 8).fillAndStroke("#F8FAFC", "#E2E8F0");
    doc.roundedRect(margin, itemCardTop, width, 30, 8).fill("#EDF4FB");
    doc.rect(margin, itemCardTop + 20, width, 10).fill("#EDF4FB");

    doc
        .fillColor("#244673")
        .font("Helvetica-Bold")
        .fontSize(8.5)
        .text("ITEM DETAILS", margin + 16, itemCardTop + 10);

    const itemRows: Array<[string, string]> = [
        ["Item Name", receipt.itemName],
        ["Quantity", `${receipt.quantity} ${receipt.quantity === 1 ? "Unit" : "Units"}`],
        ["Unit Price", formatPdfCurrency(receipt.unitPrice)],
        ["Proposal Total", formatPdfCurrency(receipt.proposalTotalAmount)],
    ];

    let itemRowY = itemCardTop + 44;
    for (const [label, value] of itemRows) {
        doc.fillColor("#334155").font("Helvetica").fontSize(9.5).text(label, margin + 16, itemRowY);
        doc
            .fillColor("#0F1D2F")
            .font("Helvetica-Bold")
            .fontSize(9.5)
            .text(value, margin + 150, itemRowY, { width: width - 166, align: "right" });
        itemRowY += 24;
    }

    const lowerTop = itemCardTop + 168;
    const boxWidth = (width - 18) / 2;

    doc
        .roundedRect(margin, lowerTop, boxWidth, 134, 8)
        .fillAndStroke("#F8FAFC", "#E2E8F0");
    doc
        .fillColor("#244673")
        .font("Helvetica-Bold")
        .fontSize(8.5)
        .text("REFERENCE DETAILS", margin + 16, lowerTop + 14);

    const refRows: Array<[string, string]> = [
        ["Quotation ID", receipt.quotationCode],
        ["Proposal ID", receipt.proposalCode],
        ["Gateway Ref", receipt.razorpayPaymentId ?? "—"],
        ["Paid On", formatPdfDate(receipt.paidAt)],
    ];

    let refY = lowerTop + 38;
    for (const [label, value] of refRows) {
        doc.fillColor("#334155").font("Helvetica").fontSize(9).text(label, margin + 16, refY);
        doc
            .fillColor("#0F1D2F")
            .font("Helvetica-Bold")
            .fontSize(9)
            .text(value, margin + 90, refY, { width: boxWidth - 106, align: "right" });
        refY += 22;
    }

    const summaryX = margin + boxWidth + 18;
    doc
        .roundedRect(summaryX, lowerTop, boxWidth, 134, 8)
        .fillAndStroke("#FFFFFF", "#CBD5E1");
    doc
        .fillColor("#244673")
        .font("Helvetica-Bold")
        .fontSize(8.5)
        .text("PAYMENT SUMMARY", summaryX + 16, lowerTop + 14);

    doc
        .fillColor("#475569")
        .font("Helvetica")
        .fontSize(9.5)
        .text("Total Proposal Amount", summaryX + 16, lowerTop + 38);
    doc
        .fillColor("#0F1D2F")
        .font("Helvetica-Bold")
        .fontSize(10)
        .text(formatPdfCurrency(receipt.proposalTotalAmount), summaryX + 125, lowerTop + 38, {
            width: boxWidth - 141,
            align: "right",
        });

    doc
        .fillColor("#475569")
        .font("Helvetica")
        .fontSize(9.5)
        .text("Platform Fee", summaryX + 16, lowerTop + 60);
    doc
        .fillColor("#059669")
        .font("Helvetica-Bold")
        .fontSize(9.5)
        .text("FREE", summaryX + 125, lowerTop + 60, {
            width: boxWidth - 141,
            align: "right",
        });

    doc
        .moveTo(summaryX + 16, lowerTop + 82)
        .lineTo(summaryX + boxWidth - 16, lowerTop + 82)
        .strokeColor("#E2E8F0")
        .lineWidth(0.75)
        .stroke();

    doc
        .fillColor("#059669")
        .font("Helvetica-Bold")
        .fontSize(11)
        .text("Amount Paid", summaryX + 16, lowerTop + 96);
    doc
        .fillColor("#059669")
        .font("Helvetica-Bold")
        .fontSize(14)
        .text(formatPdfCurrency(receipt.amount), summaryX + 100, lowerTop + 94, {
            width: boxWidth - 116,
            align: "right",
        });

    const footerTop = 752;
    doc
        .moveTo(margin, footerTop)
        .lineTo(margin + width, footerTop)
        .strokeColor("#E2E8F0")
        .lineWidth(0.75)
        .stroke();

    doc
        .fillColor("#64748B")
        .font("Helvetica")
        .fontSize(8.5)
        .text(
            "This is a computer-generated payment receipt and does not require a physical signature.",
            margin,
            footerTop + 12,
            { width, align: "center" }
        );
    doc
        .fillColor("#94A3B8")
        .font("Helvetica")
        .fontSize(8)
        .text("Dealio Platform", margin, footerTop + 26, { width, align: "center" });
}
