import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import Loading from "./Loading" 

export default function ProtectedRoutes(){

    const { accessToken, loading } = useAuth()
    console.log({ accessToken, loading })

    if (loading) {
        return <Loading />
    }

    if (!accessToken) return <Navigate to="auth" replace/>

    return <Outlet />
}