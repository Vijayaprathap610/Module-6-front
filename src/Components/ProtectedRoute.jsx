import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const ProtectedRoute = ({ children, allow = ['admin', 'passenger'] }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    if (!allow.includes(user.role)) return <Navigate to="/" replace />;
    return children;
};

export default ProtectedRoute;
