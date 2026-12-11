import { z } from "zod";

export const generateChatbotResponseSchema = z.object({
    message: z.string().trim().min(1, "Message is required").max(300, "Message cannot exceed 300 characters"),
});