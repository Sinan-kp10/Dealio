import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import ConfirmationModal from "../../src/components/common/confirmationModel/ConfirmationModal";

describe("ConfirmationModal", () => {

    const onClose = vi.fn();
    const onConfirm = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("should display the modal when open", () => {
        render(
            <ConfirmationModal
                isOpen={true}
                onClose={onClose}
                onConfirm={onConfirm}
            />
        );

        expect(screen.queryByText("Log Out?")).not.toBeNull();
    });

    it("should not display the modal when closed", () => {
        render(
            <ConfirmationModal
                isOpen={false}
                onClose={onClose}
                onConfirm={onConfirm}
            />
        );

        expect(screen.queryByText("Log Out?")).toBeNull();
    });

    it("should call onConfirm when clicking Confirm", () => {
        render(
            <ConfirmationModal
                isOpen={true}
                onClose={onClose}
                onConfirm={onConfirm}
            />
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Confirm" })
        );

        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it("should call onClose when clicking Cancel", () => {
        render(
            <ConfirmationModal
                isOpen={true}
                onClose={onClose}
                onConfirm={onConfirm}
            />
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Cancel" })
        );

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("should disable buttons while loading", () => {
        render(
            <ConfirmationModal
                isOpen={true}
                onClose={onClose}
                onConfirm={onConfirm}
                loading={true}
            />
        );

        const buttons = screen.getAllByRole<HTMLButtonElement>("button");

        buttons.forEach((button) => {
            expect(button.disabled).toBe(true);
        });
    });
});