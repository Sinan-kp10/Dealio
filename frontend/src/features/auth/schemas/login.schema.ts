import { z } from "zod";

export const loginSchema = z.object({

    email: z.email("Enter a valid email address"),

    password: z
        .string()
        .min(6, "Invalid email or password")
        .regex(/[a-z]/, "Invalid email or password")
        .regex(/[A-Z]/, "Invalid email or password"),
})
