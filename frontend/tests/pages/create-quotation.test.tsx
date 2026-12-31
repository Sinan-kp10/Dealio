import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

import CreateQuotationPage from "../../src/features/quotations/pages/customer/CreateQuotationPage";
import useCategoryStore from "../../src/stores/category.store";
import { createQuotationRequest } from "../../src/features/quotations/services/quotation.service";

vi.mock("../../src/features/quotations/services/quotation.service", () => ({
    createQuotationRequest: vi.fn()
}));

vi.mock("react-router-dom", () => ({
    useNavigate: () => vi.fn()
}));

describe("CreateQuotationPage", () => {

    const categoryId = "550e8400-e29b-41d4-a716-446655440000";
    const subCategoryId = "550e8400-e29b-41d4-a716-446655440001";

    beforeEach(() => {
        vi.clearAllMocks();

        useCategoryStore.getState().setCategories([
            {
                id: categoryId,
                name: "Electronics",
                subcategories: [
                    {
                        id: subCategoryId,
                        name: "Laptops"
                    }
                ]
            }
        ]);
    });

    it("should display validation errors for an empty form", async () => {
        render(<CreateQuotationPage />);

        fireEvent.click(
            screen.getByRole("button", {
                name: "Submit Quotation Request"
            })
        );

        const error = await screen.findByText(
            "Product name must be at least 2 characters"
        );

        expect(error).not.toBeNull();
        expect(createQuotationRequest).not.toHaveBeenCalled();
    });

    it("should enable subcategory after selecting category", () => {
        render(<CreateQuotationPage />);

        const subCategory =
            screen.getByLabelText<HTMLSelectElement>(/Sub Category/i);

        expect(subCategory.disabled).toBe(true);

        fireEvent.change(
            screen.getByLabelText(/^Category/i),
            { target: { value: categoryId } }
        );

        expect(subCategory.disabled).toBe(false);
        expect(screen.queryByRole("option", {
            name: "Laptops"
        })).not.toBeNull();
    });

    it("should submit a valid quotation request", async () => {
        vi.mocked(createQuotationRequest).mockResolvedValue({
            success: true,
            message: "Quotation created successfully"
        });

        render(<CreateQuotationPage />);

        fireEvent.change(screen.getByLabelText(/Product Name/i), {
            target: { value: "Dell Laptop" }
        });

        fireEvent.change(screen.getByLabelText(/^Category/i), {
            target: { value: categoryId }
        });

        fireEvent.change(screen.getByLabelText(/Sub Category/i), {
            target: { value: subCategoryId }
        });

        fireEvent.change(screen.getByLabelText(/Quantity/i), {
            target: { value: "5" }
        });

        fireEvent.change(screen.getByLabelText(/Description/i), {
            target: { value: "Need five laptops for office use" }
        });

        fireEvent.click(
            screen.getByRole("button", {
                name: "Submit Quotation Request"
            })
        );

        await waitFor(() => {
            expect(createQuotationRequest).toHaveBeenCalledExactlyOnceWith({
                productName: "Dell Laptop",
                categoryId,
                subCategoryId,
                quantity: 5,
                budget: null,
                location: null,
                description: "Need five laptops for office use"
            });
        });
    });
});