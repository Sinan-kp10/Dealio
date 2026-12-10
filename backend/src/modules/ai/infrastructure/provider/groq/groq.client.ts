import Groq from "groq-sdk";
import { env } from "../../../../../config/env.js";

export const groqClient = new Groq({
    apiKey: env.groq.apiKey,
    timeout: 15_000,
    maxRetries: 0,
});
