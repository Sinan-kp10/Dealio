import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import LoginPage from "../../src/features/auth/pages/LoginPage";
import useAuthStore from "../../src/stores/auth.store";
import { login } from "../../src/features/auth/services/auth.service";
import { APP_ROUTES } from "../../src/constants/routes.constants";

const navigate = vi.fn();

vi.mock("../../src/features/auth/services/auth.service", () => ({
    login: vi.fn()
}));

vi.mock("react-router-dom", async (importOriginal) => {
    const actual = await importOriginal<typeof import("react-router-dom")>();

    return {
        ...actual,
        useNavigate: () => navigate
    };
});

describe("LoginPage", () => {

    beforeEach(() => {
        vi.clearAllMocks();
        useAuthStore.getState().clearAuth();
    });

    const renderPage = () => {
        render(
            <MemoryRouter>
                <LoginPage />
            </MemoryRouter>
        );
    };

    it("should toggle password visibility", () => {
        renderPage();

        const password =screen.getByLabelText<HTMLInputElement>("Password");

        expect(password.type).toBe("password");

        fireEvent.click(
            screen.getByRole("button", { name: "Show password" })
        );

        expect(password.type).toBe("text");

        fireEvent.click(
            screen.getByRole("button", { name: "Hide password" })
        );

        expect(password.type).toBe("password");
    });

    it("should display an error for invalid email", async () => {
        renderPage();

        fireEvent.change(screen.getByLabelText("Email"), {
            target: { value: "invalid-email" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Log In" })
        );

        const error = await screen.findByText(
            "Enter a valid email address"
        );

        expect(error).not.toBeNull();
        expect(login).not.toHaveBeenCalled();
    });

    it("should login and update authentication state", async () => {

        vi.mocked(login).mockResolvedValue({
            success: true,
            message: "Login successful",
            data: {
                user: {
                    id: "customer-1",
                    name: "Test Customer",
                    email: "customer@example.com",
                    role: "CUSTOMER",
                    phone: null,
                    phoneVerified: false
                }
            }
        });

        renderPage();

        fireEvent.change(screen.getByLabelText("Email"), {
            target: { value: "customer@example.com" }
        });

        fireEvent.change(screen.getByLabelText("Password"), {
            target: { value: "Password123" }
        });

        fireEvent.click(
            screen.getByRole("button", { name: "Log In" })
        );

        await waitFor(() => {
            expect(login).toHaveBeenCalledExactlyOnceWith({
                email: "customer@example.com",
                password: "Password123"
            });

            expect(useAuthStore.getState().isAuthenticated).toBe(true);

            expect(useAuthStore.getState().user?.role).toBe("CUSTOMER");

            expect(navigate).toHaveBeenCalledWith(
                APP_ROUTES.CUSTOMER.HOME
            );
        });
    });
});