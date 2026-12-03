import type ExcelJS from "exceljs";
import {formatReportDate,formatReportDateTime,} from "../../../../shared/utils/formatters.util";
import {
    AdminPaymentExportQueryDto,
    AdminPaymentListItemDto,
    AdminPaymentSummaryDto,
} from "../../application/dto/admin-payment.dto";

export function renderAdminPaymentsReportExcel(
    workbook: ExcelJS.Workbook,
    items: AdminPaymentListItemDto[],
    summary: AdminPaymentSummaryDto,
    filters: AdminPaymentExportQueryDto,
    generatedAt: Date
): void {
    const sheet = workbook.addWorksheet("Admin Payments Report");

    sheet.addRow(["DEALIO - Admin Payments & Payouts Report"]).font = { bold: true, size: 14 };
    sheet.addRow(["Generated On", formatReportDateTime(generatedAt)]);
    sheet.addRow([
        "Applied Filters",
        `Status: ${filters.status ?? "ALL"} | From Date: ${
            filters.fromDate ? formatReportDate(filters.fromDate) : "Any"
        } | To Date: ${filters.toDate ? formatReportDate(filters.toDate) : "Any"}${
            filters.search?.trim() ? ` | Search: "${filters.search.trim()}"` : ""
        }`,
    ]);
    sheet.addRow([]);

    const summaryHeader = sheet.addRow([
        "Total Collected",
        "Paid to Enterprises",
        "Pending Payouts",
        "Platform Revenue",
        "Total Records",
    ]);
    summaryHeader.font = { bold: true };
    sheet.addRow([
        summary.totalCollected,
        summary.paidToEnterprises,
        summary.pendingPayouts,
        summary.platformRevenue,
        items.length,
    ]);
    sheet.addRow([]);

    const headerRow = sheet.addRow([
        "Transaction",
        "Date",
        "Customer",
        "Email",
        "Quotation",
        "Proposal",
        "Amount (INR)",
        "Payable (INR)",
        "Revenue (INR)",
        "Commission (%)",
        "Status",
    ]);
    headerRow.font = { bold: true, color: { argb: "FFFFFFFF" } };
    headerRow.eachCell((cell) => {
        cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FF244673" },
        };
    });

    for (const item of items) {
        sheet.addRow([
            item.transactionCode,
            formatReportDate(item.createdAt),
            item.customerName,
            item.customerEmail,
            item.quotationCode,
            item.proposalCode,
            item.amount,
            item.enterprisePayable,
            item.platformRevenue,
            Number(item.commissionRate.toFixed(2)),
            item.payoutStatus,
        ]);
    }

    sheet.columns.forEach((column, colIndex) => {
        let maxLength = 14;
        sheet.eachRow((row, rowNumber) => {
            if (rowNumber < headerRow.number) return;
            const value = row.getCell(colIndex + 1).value;
            const text = value ? String(value) : "";
            if (text.length + 4 > maxLength) {
                maxLength = text.length + 4;
            }
        });
        column.width = maxLength;
    });
}
