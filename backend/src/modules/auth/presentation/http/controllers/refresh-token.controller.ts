import type { Request, Response, NextFunction } from "express";
import type { IUseCase } from "../../../../../shared/application/base.usecase";
import type { RefreshTokenResponseDto } from "../../../application/use-cases/refresh-token.use-case";
import { sendResponse } from "../../../../../shared/presentation/api-response";
import { clearAuthCookies, setAuthCookies } from "../utils/auth-cookies";

export class RefreshTokenController {
    constructor(private readonly refreshTokenUseCase: IUseCase<string | undefined, RefreshTokenResponseDto>) {}

    refresh = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const incomingToken = req.cookies?.refreshToken;

            const result = await this.refreshTokenUseCase.execute(incomingToken);

            setAuthCookies(res, result.accessToken, result.refreshToken);

            sendResponse(res, "Token refreshed successfully.", {
                user: result.user,
            });
        } catch (error) {
            clearAuthCookies(res);

            next(error);
        }
    };
}
