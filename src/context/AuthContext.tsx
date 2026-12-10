import { createContext, useContext } from "react"

interface AuthContextType {
    accessToken: string | null
    setAccessToken: React.Dispatch<React.SetStateAction<string | null>>
}

const AuthContext = createContext<AuthContextType | null>(null)

export default AuthContext

export const useAuth =()=>{
    const context = useContext(AuthContext)

    if(!context) throw new Error("invalid auth")
    
    return context
}