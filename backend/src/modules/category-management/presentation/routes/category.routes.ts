import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { getCategoriesSchema } from "../validators/get-category.schema";
import { categoryController, subCategoryController } from "../../infrastructure/container/category.cantainer";
import { createCategorySchema } from "../validators/create-category.schema";
import { updateCategorySchema } from "../validators/updateCategory.schema";
import { createSubCategorySchema } from "../validators/create-sub-category.schema";
import { getSubCategoriesSchema } from "../validators/get-sub-category.schema";
import { updateSubCategorySchema } from "../validators/update-sub-category.schema";

const router = Router();

// Public active categories
router.get(BACKEND_ROUTES.CATEGORY_MANAGEMENT.ACTIVE_CATEGORIES, categoryController.getActiveCategoriesWithSubcategories);

router.use(authMiddleware);
router.use(requireRole("ADMIN"));
router.get(BACKEND_ROUTES.CATEGORY_MANAGEMENT.CATEGORIES, validateRequest(getCategoriesSchema, "query"), categoryController.getCategories);
router.post(BACKEND_ROUTES.CATEGORY_MANAGEMENT.CATEGORIES, validateRequest(createCategorySchema), categoryController.createCategory);
router.patch(BACKEND_ROUTES.CATEGORY_MANAGEMENT.CATEGORY_BY_ID, validateRequest(updateCategorySchema), categoryController.updateCategory);

router.get(BACKEND_ROUTES.CATEGORY_MANAGEMENT.SUBCATEGORIES, validateRequest(getSubCategoriesSchema, "query"), subCategoryController.getSubCategories);
router.post(BACKEND_ROUTES.CATEGORY_MANAGEMENT.SUBCATEGORIES, validateRequest(createSubCategorySchema), subCategoryController.createSubCategory);
router.patch(BACKEND_ROUTES.CATEGORY_MANAGEMENT.SUBCATEGORY_BY_ID, validateRequest(updateSubCategorySchema), subCategoryController.updateSubCategory);

export default router;
