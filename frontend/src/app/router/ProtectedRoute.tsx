import { Navigate, Outlet } from "react-router-dom";
import { APP_ROUTES } from "../../constants/routes.constants";
import useAuthStore from "../../stores/auth.store";
import FullPageSpinner from "../../components/common/loading/FullPageSpinner";
import { AiChatWidget } from "../../features/ai/components/AiChatWidget";

interface ProtectedRouteProps {
  allowedRoles: ("ADMIN" | "ENTERPRISE_MANAGER" | "CUSTOMER")[];
}

function ProtectedRoute({allowedRoles} : ProtectedRouteProps){

    const isAuthenticated = useAuthStore((state)=> state.isAuthenticated)
    const isLoading = useAuthStore((state) => state.isLoading)
    const user = useAuthStore((state) => state.user)

    if (isLoading) {
        return <FullPageSpinner />
    }

    if (!isAuthenticated || !user) {
        return <Navigate to={APP_ROUTES.AUTH.LOGIN} replace />;
    }

    if (!allowedRoles.includes(user.role)) {
        return <Navigate to={APP_ROUTES.PUBLIC.FORBIDDEN} replace />;
    }

    return (
        <>
            <Outlet />
            <AiChatWidget />
        </>
    );
}

export default ProtectedRoute