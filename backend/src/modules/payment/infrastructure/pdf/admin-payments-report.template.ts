import {
    AdminPaymentExportQueryDto,
    AdminPaymentListItemDto,
    AdminPaymentSummaryDto,
} from "../../application/dto/admin-payment.dto";

function formatPdfCurrency(amount: number): string {
    return `INR ${Math.round(amount).toLocaleString("en-IN")}`;
}

function formatPdfDateTime(date: Date | string): string {
    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
}

function formatPdfDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function drawTableHeader(doc: PDFKit.PDFDocument, margin: number, width: number, y: number): number {
    doc.rect(margin, y, width, 22).fill("#F1F5F9");
    doc.fillColor("#334155").font("Helvetica-Bold").fontSize(8);

    doc.text("TRANSACTION", margin + 8, y + 7, { width: 85 });
    doc.text("CUSTOMER", margin + 96, y + 7, { width: 115 });
    doc.text("QUOTE / PROPOSAL", margin + 214, y + 7, { width: 92 });
    doc.text("AMOUNT", margin + 309, y + 7, { width: 65, align: "right" });
    doc.text("PAYABLE", margin + 377, y + 7, { width: 65, align: "right" });
    doc.text("STATUS", margin + 448, y + 7, { width: 50, align: "center" });

    return y + 26;
}

export function renderAdminPaymentsReportPdf(
    doc: PDFKit.PDFDocument,
    items: AdminPaymentListItemDto[],
    summary: AdminPaymentSummaryDto,
    filters: AdminPaymentExportQueryDto,
    generatedAt: Date
): void {
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const margin = 40;
    const width = pageWidth - margin * 2;

    doc.rect(0, 0, pageWidth, 88).fill("#244673");
    doc.fillColor("#FFFFFF").font("Helvetica-Bold").fontSize(20).text("DEALIO", margin, 22);
    doc
        .fillColor("#CBD5E1")
        .font("Helvetica")
        .fontSize(9.5)
        .text("Admin Payments & Payouts Report", margin, 48);

    doc
        .fillColor("#CBD5E1")
        .font("Helvetica-Bold")
        .fontSize(8)
        .text("GENERATED ON", margin + width - 200, 26, { width: 200, align: "right" });
    doc
        .fillColor("#FFFFFF")
        .font("Helvetica-Bold")
        .fontSize(10)
        .text(formatPdfDateTime(generatedAt), margin + width - 200, 40, { width: 200, align: "right" });

    // Applied Filters Box
    let y = 104;
    const filterParts: string[] = [
        `Status: ${filters.status ?? "ALL"}`,
        `From Date: ${filters.fromDate ? formatPdfDate(filters.fromDate) : "Any"}`,
        `To Date: ${filters.toDate ? formatPdfDate(filters.toDate) : "Any"}`,
    ];
    if (filters.search?.trim()) {
        filterParts.push(`Search: "${filters.search.trim()}"`);
    }

    doc.rect(margin, y, width, 42).fill("#F8FAFC").stroke("#E2E8F0");
    doc.fillColor("#64748B").font("Helvetica-Bold").fontSize(8).text("APPLIED FILTERS", margin + 10, y + 8);
    doc
        .fillColor("#0F172A")
        .font("Helvetica")
        .fontSize(9)
        .text(filterParts.join("   |   "), margin + 10, y + 21, { width: width - 20 });

    y += 54;

    // Summary Strip
    const cardGap = 8;
    const cardWidth = (width - cardGap * 3) / 4;
    const summaryCards = [
        { label: "TOTAL COLLECTED", value: formatPdfCurrency(summary.totalCollected), color: "#0F172A" },
        { label: "PAID TO ENTERPRISES", value: formatPdfCurrency(summary.paidToEnterprises), color: "#15803D" },
        { label: "PENDING PAYOUTS", value: formatPdfCurrency(summary.pendingPayouts), color: "#B45309" },
        { label: "PLATFORM REVENUE", value: formatPdfCurrency(summary.platformRevenue), color: "#244673" },
    ];

    summaryCards.forEach((card, index) => {
        const x = margin + index * (cardWidth + cardGap);
        doc.rect(x, y, cardWidth, 38).fill("#F8FAFC").stroke("#E2E8F0");
        doc
            .fillColor("#64748B")
            .font("Helvetica-Bold")
            .fontSize(7)
            .text(card.label, x + 8, y + 7, { width: cardWidth - 16 });
        doc
            .fillColor(card.color)
            .font("Helvetica-Bold")
            .fontSize(10)
            .text(card.value, x + 8, y + 20, { width: cardWidth - 16 });
    });

    y += 48;
    doc
        .fillColor("#475569")
        .font("Helvetica-Bold")
        .fontSize(8.5)
        .text(`Total Records: ${items.length}`, margin, y);

    y += 16;
    y = drawTableHeader(doc, margin, width, y);

    if (items.length === 0) {
        doc
            .fillColor("#64748B")
            .font("Helvetica")
            .fontSize(10)
            .text("No payment records found for the selected filters.", margin, y + 16, {
                width,
                align: "center",
            });
        return;
    }

    for (const item of items) {
        if (y + 34 > pageHeight - 40) {
            doc.addPage();
            y = 40;
            y = drawTableHeader(doc, margin, width, y);
        }

        doc.fillColor("#0F172A").font("Helvetica-Bold").fontSize(8).text(item.transactionCode, margin + 8, y + 4, {
            width: 85,
            ellipsis: true,
        });
        doc.fillColor("#64748B").font("Helvetica").fontSize(7).text(formatPdfDate(item.createdAt), margin + 8, y + 15, {
            width: 85,
        });

        doc.fillColor("#0F172A").font("Helvetica").fontSize(8).text(item.customerName, margin + 96, y + 4, {
            width: 115,
            ellipsis: true,
        });
        doc.fillColor("#64748B").font("Helvetica").fontSize(7).text(item.customerEmail, margin + 96, y + 15, {
            width: 115,
            ellipsis: true,
        });

        doc.fillColor("#0F172A").font("Helvetica").fontSize(8).text(item.quotationCode, margin + 214, y + 4, {
            width: 92,
            ellipsis: true,
        });
        doc.fillColor("#64748B").font("Helvetica").fontSize(7).text(item.proposalCode, margin + 214, y + 15, {
            width: 92,
            ellipsis: true,
        });

        doc
            .fillColor("#0F172A")
            .font("Helvetica-Bold")
            .fontSize(8)
            .text(formatPdfCurrency(item.amount), margin + 309, y + 8, { width: 65, align: "right" });

        doc
            .fillColor("#0F172A")
            .font("Helvetica")
            .fontSize(8)
            .text(formatPdfCurrency(item.enterprisePayable), margin + 377, y + 8, { width: 65, align: "right" });

        doc
            .fillColor(item.payoutStatus === "PAID" ? "#15803D" : "#B45309")
            .font("Helvetica-Bold")
            .fontSize(8)
            .text(item.payoutStatus, margin + 448, y + 8, { width: 50, align: "center" });

        y += 28;
        doc
            .moveTo(margin, y)
            .lineTo(margin + width, y)
            .lineWidth(0.5)
            .strokeColor("#E2E8F0")
            .stroke();
        y += 4;
    }
}
