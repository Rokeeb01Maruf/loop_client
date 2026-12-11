import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function ProtectedRoutes(){

    const { accessToken, loading } = useAuth()

    if (loading) {
        return <Navigate to="loading" replace/>
    }

    if (!accessToken) return <Navigate to="auth" replace/>
    
    return <Outlet />
}