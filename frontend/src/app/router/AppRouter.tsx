import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import FullPageSpinner from "../../components/common/loading/FullPageSpinner";
import { PublicRoute } from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import { PublicLayout } from "../../components/layouts/PublicLayout";
import CustomerSignupPage from "../../features/auth/pages/CustomerSignupPage";
import EnterpriseSignupPage from "../../features/auth/pages/EnterpriseSignupPage";
import LoginPage from "../../features/auth/pages/LoginPage"
import ForgottenPasswordPage from "../../features/auth/pages/ForgottenPasswordPage";
import ResetPassword from "../../features/auth/pages/ResetPaswordPage";
import NotFoundPage from "../../pages/NotFoundPage";
import ForbiddenPage from "../../pages/ForbiddenPage";
import AccountSuspendedPage from "../../pages/AccountSuspendedPage";
import MaintenancePage from "../../pages/MaintenancePage";
const PrivacyPolicyPage = lazy(() => import("../../pages/PrivacyPolicyPage"));
const TermsAndConditionsPage = lazy(() => import("../../pages/TermsAndConditionsPage"));
import OtpVerificationPage from "../../features/auth/pages/OtpVerificationPage";
import VerifyPasswordResetOtpPage from "../../features/auth/pages/VerifyPasswordResetOtpPage";
import CustomerLayout from "../../components/layouts/customer/CustomerLayout";
import AdminLayout from "../../components/layouts/admin/AdminLayout";
import EnterpriseManagerLayout from "../../components/layouts/enterpriseManager/EnterpriseManagerLayout";
import { HomePage } from "../../features/home/pages/common/HomePage";
const CustomerHomePage = lazy(()=> import("../../features/home/pages/customer/CustomerHomePage"))
const CustomerQuotationsPage = lazy(() => import("../../features/quotations/pages/customer/CustomerQuotationsPage"))
const CustomerQuotationDetailsPage = lazy(() => import("../../features/quotations/pages/customer/CustomerQuotationDetailsPage"))
const CreateQuotationPage = lazy(() => import("../../features/quotations/pages/customer/CreateQuotationPage"))
const CheckoutPage = lazy(() => import("../../features/payment/pages/CheckoutPage"))
const PaymentSuccessPage = lazy(() => import("../../features/payment/pages/PaymentSuccessPage"))
const PaymentFailedPage = lazy(() => import("../../features/payment/pages/PaymentFailedPage"))
const PaymentHistoryPage = lazy(() => import("../../features/payment/pages/PaymentHistoryPage"))
const AdminPaymentsPage = lazy(() => import("../../features/payment/pages/AdminPaymentsPage"))
const AdminPaymentDetailsPage = lazy(() => import("../../features/payment/pages/AdminPaymentDetailsPage"))
const EnterpriseFinancialOverviewPage = lazy(() => import("../../features/payment/pages/EnterpriseFinancialOverviewPage"))
const CustomerChatPage = lazy(() => import("../../features/chat/pages/CustomerChatPage"))
const EnterpriseChatPage = lazy(() => import("../../features/chat/pages/EnterpriseChatPage"))
const CustomerSettingsPage = lazy(()=> import("../../features/settings/pages/CustomerSttingsPage"))
const EnterpriseSettingsPage = lazy(()=> import("../../features/settings/pages/EnterpriseSettingsPage"))
const AdminSettingsPage = lazy(() => import("../../features/settings/pages/AdminSettingsPage"))
const EnterpriseProfilePage = lazy(()=> import("../../features/profile/pages/EnterpriseProfilePage"))
const CustomerProfilePage = lazy(()=> import("../../features/profile/pages/CustomerProfilePage"))
const AdminDashboardPage = lazy(()=> import("../../features/dashboard/pages/AdminDashboardPage"))
const EnterpriseDashboardPage = lazy(()=> import("../../features/dashboard/pages/EnterpriseDashboardPage"))
const EnterpriseQuotationsPage = lazy(() => import("../../features/quotations/pages/enterprise/EnterpriseAvailableQuotationsPage"))
const EnterpriseQuotationDetailsPage = lazy(() => import("../../features/quotations/pages/enterprise/EnterpriseAvailableQuotationDetailsPage"))
const EnterpriseCreateProposalPage = lazy(() => import("../../features/quotations/pages/enterprise/EnterpriseCreateProposalPage"))
const EnterpriseAcceptedProposalsPage = lazy(() => import("../../features/quotations/pages/enterprise/EnterpriseAcceptedProposalsPage"))
const EnterpriseAcceptedProposalDetailsPage = lazy(() => import("../../features/quotations/pages/enterprise/EnterpriseAcceptedProposalDetailsPage"))
const CustomerManagementPage = lazy(()=> import("../../features/user-management/pages/CustomerManagementPage"))
const CustomerDetailsPage = lazy(() => import("../../features/user-management/pages/CustomerDetailsPage"))
const EnterpriseManagementPage = lazy(()=> import("../../features/user-management/pages/EnterpriseManagementPage"))
const EnterpriseDetailsPage = lazy(() => import("../../features/user-management/pages/EnterpriseDetailsPage"))
const EnterpriseApprovalsPage = lazy(() => import("../../features/enterprise-approvals/pages/EnterpriseApprovalsPage"))
const EnterpriseApprovalDetailsPage = lazy(() => import("../../features/enterprise-approvals/pages/EnterpriseApprovalDetailsPage"))
const CategoryManagementPage = lazy(()=> import("../../features/category-management/pages/CategoryManagementPage"))

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<FullPageSpinner />}>
        <Routes>

          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/admin/enterprise-approvals" element={<EnterpriseApprovalsPage />} />
              <Route path="/admin/enterprise-approvals/:enterpriseId" element={<EnterpriseApprovalDetailsPage />} />
              <Route path="/admin/customers" element={<CustomerManagementPage />} />
              <Route path="/admin/customers/:customerId" element={<CustomerDetailsPage />} />
              <Route path="/admin/enterprises" element={<EnterpriseManagementPage />} />
              <Route path="/admin/enterprises/:enterpriseId" element={<EnterpriseDetailsPage />} />
              <Route path="/admin/categories" element={<CategoryManagementPage />} />
              <Route path="/admin/payments" element={<AdminPaymentsPage />} />
              <Route path="/admin/payments/:paymentId" element={<AdminPaymentDetailsPage />} />
              <Route path="/admin/settings" element={<AdminSettingsPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["CUSTOMER"]} />}>
            <Route element={<CustomerLayout />}>
              <Route path="/customer" element={<CustomerHomePage />} />
              <Route path="/customer/quotations" element={<CustomerQuotationsPage />} />
              <Route path="/customer/quotations/create" element={<CreateQuotationPage />} />
              <Route path="/customer/quotations/:id" element={<CustomerQuotationDetailsPage />} />
              <Route path="/customer/checkout/:quotationId" element={<CheckoutPage />} />
              <Route path="/customer/payment/success" element={<PaymentSuccessPage />} />
              <Route path="/customer/payment/failed" element={<PaymentFailedPage />} />
              <Route path="/customer/payments" element={<PaymentHistoryPage />} />
              <Route path="/customer/chat" element={<CustomerChatPage />} />
              <Route path="/customer/profile" element={<CustomerProfilePage />} />
              <Route path="/customer/settings" element={<CustomerSettingsPage />} />

            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["ENTERPRISE_MANAGER"]} />}>
            <Route element={<EnterpriseManagerLayout />}>
              <Route path="/enterprise" element={<EnterpriseDashboardPage />} />
              <Route path="/enterprise/quotations" element={<EnterpriseQuotationsPage />} />
              <Route path="/enterprise/quotations/:id" element={<EnterpriseQuotationDetailsPage />} />
              <Route path="/enterprise/quotations/:id/proposal" element={<EnterpriseCreateProposalPage />} />
              <Route path="/enterprise/accepted-requests" element={<EnterpriseAcceptedProposalsPage />} />
              <Route path="/enterprise/accepted-requests/:id" element={<EnterpriseAcceptedProposalDetailsPage />} />
              <Route path="/enterprise/financial-overview" element={<EnterpriseFinancialOverviewPage />} />
              <Route path="/enterprise/chat" element={<EnterpriseChatPage />} />
              <Route path="/enterprise/profile" element={<EnterpriseProfilePage />} />
              <Route path="/enterprise/settings" element={<EnterpriseSettingsPage />} />
            </Route>
          </Route>


          <Route element={<PublicRoute />}>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
            </Route>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgottenPasswordPage />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/verify-reset-otp" element={<VerifyPasswordResetOtpPage />} />

            <Route path="/register/customer" element={<CustomerSignupPage />} />
            <Route path="/register/enterprise" element={<EnterpriseSignupPage />} />
            <Route path="/verify-email" element={<OtpVerificationPage />} />
          </Route>

          <Route path="/forbidden" element={<ForbiddenPage />} />
          <Route path="/account-suspended" element={<AccountSuspendedPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
          <Route path="/not-found" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </Suspense>

    </BrowserRouter>
  );
}