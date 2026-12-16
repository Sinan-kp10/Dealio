import type { Request, Response, NextFunction } from "express";
import type { IUseCase } from "../../../../../shared/application/base.usecase"; 
import type { LoginDto, LoginResponseDto } from "../../../application/dto/login.dto"; 
import { sendResponse } from "../../../../../shared/presentation/api-response";
import type { IRefreshTokenService } from "../../../../../shared/interfaces/IRefreshTokenService.js";
import { clearAuthCookies, setAuthCookies } from "../utils/auth-cookies";

export class LoginController {

    constructor(
        private readonly loginUseCase: IUseCase<LoginDto, LoginResponseDto>,
        private readonly refreshTokenService: IRefreshTokenService
    ) {}

    login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data = req.body as LoginDto;

            const result = await this.loginUseCase.execute(data);

            setAuthCookies(res, result.accessToken, result.refreshToken);

            sendResponse(res, "Login successful", {
                user: result.user,
            });
        } catch (error) {
            next(error);
        }
    };

    logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId;

            if (userId) {
                await this.refreshTokenService.remove(userId);
            }

            clearAuthCookies(res);

            sendResponse(res, "Logged out successfully.");
        } catch (error) {
            next(error);
        }
    };
}
