import { AdminPayoutFilterStatus } from "./admin-payment.dto";

export interface EnterpriseExportPdfQueryDto {
    search?: string;
    status?: AdminPayoutFilterStatus;
}

export interface EnterpriseExportPdfInputDto {
    userId: string;
    query: EnterpriseExportPdfQueryDto;
}

export interface EnterpriseExportPdfFileDto {
    filename: string;
    buffer: Buffer;
}
