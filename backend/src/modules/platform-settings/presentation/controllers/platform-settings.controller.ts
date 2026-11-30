import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { sendResponse } from "../../../../shared/presentation/api-response";
import {MaintenanceStatusDto,UpdateMaintenanceInputDto} from "../../application/dto/platform-settings.dto";

export class PlatformSettingsController {
    constructor(
        private readonly getMaintenanceStatusUseCase: IUseCase<void, MaintenanceStatusDto>,
        private readonly updateMaintenanceStatusUseCase: IUseCase<UpdateMaintenanceInputDto,MaintenanceStatusDto>
    ) {}

    getMaintenanceStatus = async (_req: Request,res: Response,next: NextFunction): Promise<void> => {
        try {
            const status = await this.getMaintenanceStatusUseCase.execute();
            sendResponse(res, "Maintenance status retrieved successfully", status);
        } catch (error) {
            next(error);
        }
    };

    updateMaintenanceStatus = async (req: Request,res: Response,next: NextFunction): Promise<void> => {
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
