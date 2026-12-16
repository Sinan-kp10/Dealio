import { Navigate, Outlet } from "react-router-dom";
import { APP_ROUTES } from "../../constants/routes.constants";
import useAuthStore from "../../stores/auth.store";
import FullPageSpinner from "../../components/common/loading/FullPageSpinner";

export function PublicRoute() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

    const isLoading = useAuthStore((state) => state.isLoading)

    const user = useAuthStore((state) => state.user);

    if(isLoading){
        return <FullPageSpinner />
    }

    if(isAuthenticated && user){
        switch (user.role) {
            case "ADMIN":
                return <Navigate to={APP_ROUTES.ADMIN.DASHBOARD} replace />

            case "ENTERPRISE_MANAGER":
                return <Navigate to={APP_ROUTES.ENTERPRISE.DASHBOARD} replace />

            case "CUSTOMER":
                return <Navigate to={APP_ROUTES.CUSTOMER.HOME} replace />
        }
    }

    return <Outlet />
}