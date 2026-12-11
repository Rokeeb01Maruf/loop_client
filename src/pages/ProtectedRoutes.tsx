import { Navigate, Outlet } from "react-router-dom"


export default function ProtectedRoutes(){
    const data :number = 1
    if(data != 2){
        return <Navigate to="loading" replace/>
    }

    return <Outlet />
}