import ExcelJS from "exceljs";
import { IExcelService } from "../../shared/interfaces/IExcelService";

export class ExcelService implements IExcelService {
    generateBuffer = async (render: (workbook: ExcelJS.Workbook) => void | Promise<void>): Promise<Buffer> => {
        const workbook = new ExcelJS.Workbook();
        await render(workbook);
        const arrayBuffer = await workbook.xlsx.writeBuffer();
        return Buffer.from(arrayBuffer);
    };
}
