import express from "express";
import cors from "cors";
import helmet from "helmet";
import { httpLogger } from "../infrastructure/logging/http-logger"; 
import { errorHandler } from "./middlewares/error-handler.middleware"; 
import { globalRateLimiter } from "./middlewares/rate-limiter.middleware"; 
import { maintenanceMiddleware } from "./middlewares/maintenance.middleware";
import { notFoundMiddleware } from "./middlewares/not-found.middleware";
import { authRouter } from "../modules/auth/presentation/http/routes/auth.routes"; 
import userManagementRoutes from "../modules/user-management/presentation/routes/user-management.routes";
import customerProfileRouter from "../modules/profile/presentation/routes/customer-profile.routes";
import enterpriseProfileRouter from "../modules/profile/presentation/routes/enterprise-profile.routes"
import profilePictureRouter from "../modules/profile/presentation/routes/profile-picture.routes";
import categoryRoutes from "../modules/category-management/presentation/routes/category.routes"
import profileVerificationRoutes from "../modules/profile/presentation/routes/profile-verification.routes"
import notificationRoutes from "../modules/notification/presentation/routes/notification.routes";
import customerQuotationRoutes from "../modules/quotation-management/presentation/routes/customer/quotation-request.routes";
import enterpriseQuotationRoutes from "../modules/quotation-management/presentation/routes/enterprise/enterprise-quotation.routes";
import chatRoutes from "../modules/chat/presentation/routes/chat.routes";
import paymentRoutes from "../modules/payment/presentation/routes/payment.routes";
import adminPaymentRoutes from "../modules/payment/presentation/routes/admin-payment.routes";
import enterprisePaymentRoutes from "../modules/payment/presentation/routes/enterprise-payment.routes";
import enterpriseDashboardRoutes from "../modules/dashboard/presentation/routes/enterprise-dashboard.routes";
import adminDashboardRoutes from "../modules/dashboard/presentation/routes/admin-dashboard.routes";
import platformSettingsRoutes from "../modules/platform-settings/presentation/routes/platform-settings.routes";
import aiRoutes from "../modules/ai/presentation/routes/ai.routes.js";
import cookieParser from "cookie-parser";
import { env } from "../config/env";
const app = express();
app.set("trust proxy", 1);
app.use(helmet())

app.use(
  cors({
    origin: [env.clientUrl, "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);


app.use(express.json())
app.use(cookieParser());
app.use(httpLogger)

app.use("/api", globalRateLimiter);
app.use(maintenanceMiddleware);

app.use("/api/auth", authRouter);
app.use("/api/admin", userManagementRoutes);
app.use("/api/admin", categoryRoutes);
app.use("/api/admin/enterprises", profileVerificationRoutes);
app.use("/api/admin/payments", adminPaymentRoutes);
app.use("/api/enterprise/payments", enterprisePaymentRoutes);
app.use("/api/enterprise/dashboard", enterpriseDashboardRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/customer", customerProfileRouter);
app.use("/api/customer/quotations", customerQuotationRoutes);
app.use("/api/customer/payments", paymentRoutes);
app.use("/api/enterprise", enterpriseProfileRouter);
app.use("/api/enterprise/quotations", enterpriseQuotationRoutes);
app.use("/api/profile", profilePictureRouter);
app.use("/api/notifications", notificationRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api", platformSettingsRoutes);
app.use("/api", categoryRoutes);


app.use(notFoundMiddleware)
app.use(errorHandler)

export default app;