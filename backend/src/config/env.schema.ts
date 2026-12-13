import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce
    .number()
    .int()
    .min(1, "PORT must be at least 1")
    .max(65535, "PORT must be at most 65535")
    .default(5000),

  CLIENT_URL: z
    .string()
    .min(1, "CLIENT_URL is required")
    .default("http://localhost:5173"),

  DATABASE_URL: z
    .string()
    .min(1, "DATABASE_URL is required"),
  DIRECT_URL: z.string().optional(),

  REDIS_URL: z.string().default("redis://localhost:6379"),

  SMTP_USER: z
    .string()
    .min(1, "SMTP_USER is required"),
  SMTP_PASS: z
    .string()
    .min(1, "SMTP_PASS is required"),

  JWT_SECRET: z
    .string()
    .min(1, "JWT_SECRET is required"),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),

  ACCESS_TOKEN_COOKIE_MAX_AGE_MS: z.coerce
    .number()
    .int()
    .positive("ACCESS_TOKEN_COOKIE_MAX_AGE_MS must be positive")
    .default(15 * 60 * 1000),
  REFRESH_TOKEN_COOKIE_MAX_AGE_MS: z.coerce
    .number()
    .int()
    .positive("REFRESH_TOKEN_COOKIE_MAX_AGE_MS must be positive")
    .default(7 * 24 * 60 * 60 * 1000),
  REFRESH_TOKEN_TTL_SECONDS: z.coerce
    .number()
    .int()
    .positive("REFRESH_TOKEN_TTL_SECONDS must be positive")
    .default(7 * 24 * 60 * 60),

  AWS_REGION: z.string().min(1, "AWS_REGION is required"),
  AWS_ACCESS_KEY_ID: z.string().min(1, "AWS_ACCESS_KEY_ID is required"),
  AWS_SECRET_ACCESS_KEY: z.string().min(1, "AWS_SECRET_ACCESS_KEY is required"),
  AWS_S3_BUCKET_NAME: z.string().min(1, "AWS_S3_BUCKET_NAME is required"),

  LIVEKIT_URL: z
    .string()
    .min(1, "LIVEKIT_URL is required")
    .refine(
      (val) => val.startsWith("wss://") || val.startsWith("ws://"),
      "LIVEKIT_URL must start with ws:// or wss://"
    ),
  LIVEKIT_API_KEY: z.string().min(1, "LIVEKIT_API_KEY is required"),
  LIVEKIT_API_SECRET: z.string().min(1, "LIVEKIT_API_SECRET is required"),

  RAZORPAY_KEY_ID: z.string().min(1, "RAZORPAY_KEY_ID is required"),
  RAZORPAY_KEY_SECRET: z.string().min(1, "RAZORPAY_KEY_SECRET is required"),
  GEMINI_API_KEY: z.string().min(1, "GEMINI_API_KEY is required"),
  GROQ_API_KEY: z.string().min(1, "GROQ_API_KEY is required"),
  VOYAGE_API_KEY: z.string().min(1, "VOYAGE_API_KEY is required"),
});

export type RawEnv = z.infer<typeof envSchema>;

