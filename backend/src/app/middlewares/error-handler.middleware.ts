import type { Request, Response, NextFunction, ErrorRequestHandler } from "express";
import { AppError } from "../../shared/errors/app-error.js"; 
import { HttpStatusCode } from "../../shared/enums/http-status-code.enum.js";

export const errorHandler: ErrorRequestHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction): void => {

    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
            ...(error.field && { field: error.field }),
            ...(error.errors && { errors: error.errors }),
            ...(error.errorCode && { errorCode: error.errorCode }),
        });
        return;
    }
    console.error("Global error handler:", error);
    res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Something went wrong.",
    });
};
