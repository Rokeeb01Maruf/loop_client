import { Navigate, Outlet } from "react-router-dom"


export default function ProtectedRoutes(){
    const data :number = 2
    if(data != 2){
        return <Navigate to="auth" replace/>
    }

    return <Outlet />
}