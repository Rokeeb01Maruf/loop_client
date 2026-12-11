import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function ProtectedRoutes(){
    const data :number = 1
    if(data != 2){
        return <Navigate to="auth" replace/>
    }

    return <Outlet />
}