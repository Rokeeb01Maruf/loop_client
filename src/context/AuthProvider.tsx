import  AuthContext  from "./AuthContext"
import { useState, useContext } from "react"

export default function AuthProvider({ children } : { children : React.ReactNode }){
    const [accessToken, setAccessToken] = useState<string | null>(null)

    return (
        <AuthContext.Provider value={{ accessToken, setAccessToken }}>
            {children}
        </AuthContext.Provider>
    )
}