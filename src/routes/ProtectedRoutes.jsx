import { useContext } from "react";
import { AuthContext } from "../auth/authContext";
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute(){
    const { user } = useContext(AuthContext);
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return <Outlet />;
}