import type { RazorpayInstance, RazorpayOptions } from "../types/razorpay.types";

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

declare global {
    interface Window {
        Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
    }
}

export function loadRazorpayScript(): Promise<boolean> {
    if (typeof window === "undefined") {
        return Promise.resolve(false);
    }

    if (window.Razorpay) {
        return Promise.resolve(true);
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
        `script[src="${RAZORPAY_SCRIPT_URL}"]`
    );

    if (existingScript) {
        return new Promise((resolve) => {
            existingScript.addEventListener("load", () => resolve(Boolean(window.Razorpay)), {
                once: true,
            });
            existingScript.addEventListener("error", () => resolve(false), { once: true });
        });
    }

    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = RAZORPAY_SCRIPT_URL;
        script.async = true;
        script.onload = () => resolve(Boolean(window.Razorpay));
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
}
