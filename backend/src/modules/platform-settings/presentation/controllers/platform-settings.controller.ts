import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { sendResponse } from "../../../../shared/presentation/api-response";
import {MaintenanceStatusDto,PlatformSettingsDto,UpdatePlatformSettingsInputDto} from "../../application/dto/platform-settings.dto";

export class PlatformSettingsController {
    constructor(
        private readonly getMaintenanceStatusUseCase: IUseCase<void, MaintenanceStatusDto>,
        private readonly getPlatformSettingsUseCase: IUseCase<void, PlatformSettingsDto>,
        private readonly updatePlatformSettingsUseCase: IUseCase<UpdatePlatformSettingsInputDto,PlatformSettingsDto>
    ) {}

    getMaintenanceStatus = async (_req: Request, res: Response,next: NextFunction): Promise<void> => {
        try {
            const status = await this.getMaintenanceStatusUseCase.execute();
            sendResponse(res, "Maintenance status retrieved successfully", status);
        } catch (error) {
            next(error);
        }
    };

    getCommissionRate = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const settings = await this.getPlatformSettingsUseCase.execute();
            sendResponse(res, "Commission rate retrieved successfully", {
                commissionRate: settings.commissionRate,
            });
        } catch (error) {
            next(error);
        }
    };

    getPlatformSettings = async (_req: Request,res: Response,next: NextFunction): Promise<void> => {
        try {
            const settings = await this.getPlatformSettingsUseCase.execute();
            sendResponse(res, "Platform settings retrieved successfully", settings);
        } catch (error) {
            next(error);
        }
    };

    updatePlatformSettings = async (req: Request,res: Response,next: NextFunction): Promise<void> => {
        try {
            const { maintenanceEnabled, maintenanceMessage, commissionRate } = req.body as UpdatePlatformSettingsInputDto;

            const updated = await this.updatePlatformSettingsUseCase.execute({
                maintenanceEnabled,
                maintenanceMessage,
                commissionRate,
            });

            sendResponse(res, "Platform settings updated successfully", updated);
        } catch (error) {
            next(error);
        }
    };
}
