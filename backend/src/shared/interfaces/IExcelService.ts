import type ExcelJS from "exceljs";

export interface IExcelService {
    generateBuffer(render: (workbook: ExcelJS.Workbook) => void | Promise<void>): Promise<Buffer>;
}
