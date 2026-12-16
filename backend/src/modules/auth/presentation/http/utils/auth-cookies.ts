import type { CookieOptions, Response } from "express";
import { env } from "../../../../../config/env";

const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: "lax",
  path: "/",
};

export function setAuthCookies(res: Response,accessToken: string,refreshToken: string): void {
  res.cookie("accessToken", accessToken, {
    ...baseCookieOptions,
    maxAge: env.auth.accessTokenMaxAgeMs,
  });

  res.cookie("refreshToken", refreshToken, {
    ...baseCookieOptions,
    maxAge: env.auth.refreshTokenMaxAgeMs,
  });
}

export function clearAuthCookies(res: Response): void {
  res.clearCookie("accessToken", baseCookieOptions);
  res.clearCookie("refreshToken", baseCookieOptions);
}
