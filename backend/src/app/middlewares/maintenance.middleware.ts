import type { NextFunction, Request, Response } from "express";
import { jwtTokenService } from "../../modules/auth/infrastructure/container/infrastructure.container";
import { getMaintenanceStatusUseCase } from "../../modules/platform-settings/infrastructure/container/platform-settings.container";
import { AppError } from "../../shared/errors/app-error";
import { error } from "node:console";

const ALLOWED_PATHS = new Set([
    "/api/maintenance/status",
    "/api/auth/login",
    "/api/auth/refresh",
    "/api/auth/logout",
    "/api/auth/me",
]);

export const maintenanceMiddleware = async (req: Request,_res: Response,next: NextFunction): Promise<void> => {
    try {
        const requestPath = req.path;

        if (ALLOWED_PATHS.has(requestPath) || requestPath.startsWith("/api/admin")) {
            next();
            return;
        }

        const status = await getMaintenanceStatusUseCase.execute();
        if (!status.enabled) {
            next();
            return;
        }

        const token = req.cookies?.accessToken;
        if (token) {
            try {
                const payload = jwtTokenService.verifyAccessToken(token);
                if (payload.role === "ADMIN") {
                    next();
                    return;
                }
            } catch (error){
                console.log(error)
            }
        }

        next(new AppError(status.message || "Platform is under maintenance.", 503, "MAINTENANCE_MODE"));
    } catch (error) {
        next(error);
    }
};
