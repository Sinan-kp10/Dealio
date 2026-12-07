import { formatInrCurrency, formatReportDate, formatReportDateTime } from "../../../../shared/utils/formatters.util";
import { EnterpriseExportPdfQueryDto } from "../../application/dto/enterprise-export-pdf.dto";
import { EnterpriseFinancialOverviewItemDto, EnterpriseFinancialOverviewSummaryDto } from "../../application/dto/enterprise-financial-overview.dto";

function drawTableHeader(doc: PDFKit.PDFDocument, margin: number, width: number, y: number): number {
    doc.rect(margin, y, width, 22).fill("#F1F5F9");
    doc.fillColor("#334155").font("Helvetica-Bold").fontSize(7.5);

    doc.text("CUSTOMER", margin + 6, y + 7, { width: 110 });
    doc.text("PROPOSAL / QUOTATION", margin + 120, y + 7, { width: 135 });
    doc.text("DEAL AMOUNT", margin + 260, y + 7, { width: 75, align: "right" });
    doc.text("RECEIVABLE", margin + 340, y + 7, { width: 75, align: "right" });
    doc.text("PAYOUT STATUS", margin + 422, y + 7, { width: 86, align: "center" });

    return y + 26;
}

export function renderEnterpriseFinancialReportPdf(
    doc: PDFKit.PDFDocument,
    items: EnterpriseFinancialOverviewItemDto[],
    summary: EnterpriseFinancialOverviewSummaryDto,
    filters: EnterpriseExportPdfQueryDto,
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
        .fontSize(9)
        .text("Financial Report", margin, 48);

    doc
        .fillColor("#E2E8F0")
        .font("Helvetica")
        .fontSize(8.5)
        .text(`Generated: ${formatReportDateTime(generatedAt)}`, margin, 48, {
            width,
            align: "right",
        });

    let y = 104;

    const activeFilters: string[] = [];
    if (filters.status) activeFilters.push(`Status: ${filters.status}`);
    if (filters.search?.trim()) activeFilters.push(`Search: "${filters.search.trim()}"`);

    if (activeFilters.length > 0) {
        doc
            .fillColor("#475569")
            .font("Helvetica")
            .fontSize(8.5)
            .text(`Filters: ${activeFilters.join("  |  ")}`, margin, y, { width });
        y += 18;
    }

    const cardWidth = (width - 18) / 4;
    const cards = [
        { label: "TOTAL DEAL REVENUE", value: formatInrCurrency(summary.totalDealRevenue) },
        { label: "RECEIVED FROM ADMIN", value: formatInrCurrency(summary.receivedFromAdmin) },
        { label: "PENDING PAYOUTS", value: formatInrCurrency(summary.pendingPayouts) },
        { label: "ELIGIBLE FOR PAYOUT", value: formatInrCurrency(summary.eligibleForPayout) },
    ];

    cards.forEach((card, index) => {
        const x = margin + index * (cardWidth + 6);
        doc.roundedRect(x, y, cardWidth, 44, 4).fill("#F8FAFC").stroke("#E2E8F0");
        doc
            .fillColor("#64748B")
            .font("Helvetica-Bold")
            .fontSize(6.5)
            .text(card.label, x + 8, y + 8, { width: cardWidth - 16 });
        doc
            .fillColor("#0F1D2F")
            .font("Helvetica-Bold")
            .fontSize(10.5)
            .text(card.value, x + 8, y + 22, { width: cardWidth - 16 });
    });

    y += 58;
    y = drawTableHeader(doc, margin, width, y);

    if (items.length === 0) {
        doc
            .fillColor("#64748B")
            .font("Helvetica")
            .fontSize(9.5)
            .text("No financial records found for the selected filters.", margin, y + 16, {
                width,
                align: "center",
            });
        return;
    }

    for (const item of items) {
        if (y + 34 > pageHeight - margin) {
            doc.addPage();
            y = margin;
            y = drawTableHeader(doc, margin, width, y);
        }

        const isPaid = item.payoutStatus === "PAID";
        const statusSubtext = isPaid
            ? item.payoutDate
                ? formatReportDate(item.payoutDate)
                : ""
            : item.isPayoutEligible
            ? "Eligible"
            : "Not Eligible";

        doc.fillColor("#0F1D2F").font("Helvetica-Bold").fontSize(8).text(item.customerName, margin + 6, y + 4, { width: 110 });
        doc.fillColor("#0F1D2F").font("Helvetica-Bold").fontSize(8).text(item.proposalCode, margin + 120, y + 2, { width: 135 });
        doc.fillColor("#64748B").font("Helvetica").fontSize(7).text(item.quotationCode, margin + 120, y + 13, { width: 135 });
        doc.fillColor("#0F1D2F").font("Helvetica").fontSize(8).text(formatInrCurrency(item.dealAmount), margin + 260, y + 4, { width: 75, align: "right" });
        doc.fillColor("#0F1D2F").font("Helvetica-Bold").fontSize(8).text(formatInrCurrency(item.receivable), margin + 340, y + 4, { width: 75, align: "right" });

        doc
            .fillColor(isPaid ? "#059669" : "#D97706")
            .font("Helvetica-Bold")
            .fontSize(8)
            .text(isPaid ? "Paid" : "Pending", margin + 422, y + 2, { width: 86, align: "center" });

        if (statusSubtext) {
            doc
                .fillColor("#64748B")
                .font("Helvetica")
                .fontSize(7)
                .text(statusSubtext, margin + 422, y + 13, { width: 86, align: "center" });
        }

        y += 28;
        doc.moveTo(margin, y).lineTo(margin + width, y).strokeColor("#E2E8F0").lineWidth(0.5).stroke();
        y += 4;
    }
}
