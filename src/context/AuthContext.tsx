import { createContext } from "react"

interface AuthContextType {
    accessToken: string | null
    setAccessToken: React.Dispatch<React.SetStateAction<string | null>>
}

const AuthContext = createContext<AuthContextType | null>(null)

export default AuthContext