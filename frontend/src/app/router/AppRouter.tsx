import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import { APP_ROUTES } from "../../constants/routes.constants";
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
import OtpVerificationPage from "../../features/auth/pages/OtpVerificationPage";
import VerifyPasswordResetOtpPage from "../../features/auth/pages/VerifyPasswordResetOtpPage";
import CustomerLayout from "../../components/layouts/customer/CustomerLayout";
import AdminLayout from "../../components/layouts/admin/AdminLayout";
import EnterpriseManagerLayout from "../../components/layouts/enterpriseManager/EnterpriseManagerLayout";
import { HomePage } from "../../features/home/pages/common/HomePage";
const PrivacyPolicyPage = lazy(() => import("../../pages/PrivacyPolicyPage"));
const TermsAndConditionsPage = lazy(() => import("../../pages/TermsAndConditionsPage"));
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
              <Route path={APP_ROUTES.ADMIN.DASHBOARD} element={<AdminDashboardPage />} />
              <Route path={APP_ROUTES.ADMIN.ENTERPRISE_APPROVALS} element={<EnterpriseApprovalsPage />} />
              <Route path={APP_ROUTES.ADMIN.ENTERPRISE_APPROVAL_DETAILS} element={<EnterpriseApprovalDetailsPage />} />
              <Route path={APP_ROUTES.ADMIN.CUSTOMERS} element={<CustomerManagementPage />} />
              <Route path={APP_ROUTES.ADMIN.CUSTOMER_DETAILS} element={<CustomerDetailsPage />} />
              <Route path={APP_ROUTES.ADMIN.ENTERPRISES} element={<EnterpriseManagementPage />} />
              <Route path={APP_ROUTES.ADMIN.ENTERPRISE_DETAILS} element={<EnterpriseDetailsPage />} />
              <Route path={APP_ROUTES.ADMIN.CATEGORIES} element={<CategoryManagementPage />} />
              <Route path={APP_ROUTES.ADMIN.PAYMENTS} element={<AdminPaymentsPage />} />
              <Route path={APP_ROUTES.ADMIN.PAYMENT_DETAILS} element={<AdminPaymentDetailsPage />} />
              <Route path={APP_ROUTES.ADMIN.SETTINGS} element={<AdminSettingsPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["CUSTOMER"]} />}>
            <Route element={<CustomerLayout />}>
              <Route path={APP_ROUTES.CUSTOMER.HOME} element={<CustomerHomePage />} />
              <Route path={APP_ROUTES.CUSTOMER.QUOTATIONS} element={<CustomerQuotationsPage />} />
              <Route path={APP_ROUTES.CUSTOMER.QUOTATION_CREATE} element={<CreateQuotationPage />} />
              <Route path={APP_ROUTES.CUSTOMER.QUOTATION_DETAILS} element={<CustomerQuotationDetailsPage />} />
              <Route path={APP_ROUTES.CUSTOMER.CHECKOUT} element={<CheckoutPage />} />
              <Route path={APP_ROUTES.CUSTOMER.PAYMENT_SUCCESS} element={<PaymentSuccessPage />} />
              <Route path={APP_ROUTES.CUSTOMER.PAYMENT_FAILED} element={<PaymentFailedPage />} />
              <Route path={APP_ROUTES.CUSTOMER.PAYMENTS} element={<PaymentHistoryPage />} />
              <Route path={APP_ROUTES.CUSTOMER.CHAT} element={<CustomerChatPage />} />
              <Route path={APP_ROUTES.CUSTOMER.PROFILE} element={<CustomerProfilePage />} />
              <Route path={APP_ROUTES.CUSTOMER.SETTINGS} element={<CustomerSettingsPage />} />

            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["ENTERPRISE_MANAGER"]} />}>
            <Route element={<EnterpriseManagerLayout />}>
              <Route path={APP_ROUTES.ENTERPRISE.DASHBOARD} element={<EnterpriseDashboardPage />} />
              <Route path={APP_ROUTES.ENTERPRISE.QUOTATIONS} element={<EnterpriseQuotationsPage />} />
              <Route path={APP_ROUTES.ENTERPRISE.QUOTATION_DETAILS} element={<EnterpriseQuotationDetailsPage />} />
              <Route path={APP_ROUTES.ENTERPRISE.CREATE_PROPOSAL} element={<EnterpriseCreateProposalPage />} />
              <Route path={APP_ROUTES.ENTERPRISE.ACCEPTED_REQUESTS} element={<EnterpriseAcceptedProposalsPage />} />
              <Route path={APP_ROUTES.ENTERPRISE.ACCEPTED_REQUEST_DETAILS} element={<EnterpriseAcceptedProposalDetailsPage />} />
              <Route path={APP_ROUTES.ENTERPRISE.FINANCIAL_OVERVIEW} element={<EnterpriseFinancialOverviewPage />} />
              <Route path={APP_ROUTES.ENTERPRISE.CHAT} element={<EnterpriseChatPage />} />
              <Route path={APP_ROUTES.ENTERPRISE.PROFILE} element={<EnterpriseProfilePage />} />
              <Route path={APP_ROUTES.ENTERPRISE.SETTINGS} element={<EnterpriseSettingsPage />} />
            </Route>
          </Route>


          <Route element={<PublicRoute />}>
            <Route element={<PublicLayout />}>
              <Route path={APP_ROUTES.PUBLIC.HOME} element={<HomePage />} />
            </Route>
            <Route path={APP_ROUTES.AUTH.LOGIN} element={<LoginPage />} />
            <Route path={APP_ROUTES.AUTH.FORGOT_PASSWORD} element={<ForgottenPasswordPage />} />
            <Route path={APP_ROUTES.AUTH.RESET_PASSWORD} element={<ResetPassword />} />
            <Route path={APP_ROUTES.AUTH.VERIFY_RESET_OTP} element={<VerifyPasswordResetOtpPage />} />

            <Route path={APP_ROUTES.AUTH.REGISTER_CUSTOMER} element={<CustomerSignupPage />} />
            <Route path={APP_ROUTES.AUTH.REGISTER_ENTERPRISE} element={<EnterpriseSignupPage />} />
            <Route path={APP_ROUTES.AUTH.VERIFY_EMAIL} element={<OtpVerificationPage />} />
          </Route>

          <Route path={APP_ROUTES.PUBLIC.FORBIDDEN} element={<ForbiddenPage />} />
          <Route path={APP_ROUTES.PUBLIC.ACCOUNT_SUSPENDED} element={<AccountSuspendedPage />} />
          <Route path={APP_ROUTES.PUBLIC.MAINTENANCE} element={<MaintenancePage />} />
          <Route path={APP_ROUTES.PUBLIC.PRIVACY_POLICY} element={<PrivacyPolicyPage />} />
          <Route path={APP_ROUTES.PUBLIC.TERMS_AND_CONDITIONS} element={<TermsAndConditionsPage />} />
          <Route path={APP_ROUTES.PUBLIC.NOT_FOUND} element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </Suspense>

    </BrowserRouter>
  );
}