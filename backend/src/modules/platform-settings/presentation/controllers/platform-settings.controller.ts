import type { NextFunction, Request, Response } from "express";
import { sendResponse } from "../../../../shared/presentation/api-response";
import { UpdateMaintenanceInputDto } from "../../application/dto/platform-settings.dto";
import { GetMaintenanceStatusUseCase } from "../../application/use-cases/get-maintenance-status.use-case";
import { UpdateMaintenanceStatusUseCase } from "../../application/use-cases/update-maintenance-status.use-case";

export class PlatformSettingsController {
    constructor(
        private readonly getMaintenanceStatusUseCase: GetMaintenanceStatusUseCase,
        private readonly updateMaintenanceStatusUseCase: UpdateMaintenanceStatusUseCase
    ) {}

    getMaintenanceStatus = async (
        _req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const status = await this.getMaintenanceStatusUseCase.execute();
            sendResponse(res, "Maintenance status retrieved successfully", status);
        } catch (error) {
            next(error);
        }
    };

    updateMaintenanceStatus = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const { enabled, message } = req.body as UpdateMaintenanceInputDto;

            const status = await this.updateMaintenanceStatusUseCase.execute({
                enabled,
                message,
                updatedBy: req.auth?.userId,
            });

            sendResponse(res, "Maintenance settings updated successfully", status);
        } catch (error) {
            next(error);
        }
    };
}
