import  AuthContext  from "./AuthContext"
import { useState, useEffect } from "react"

export default function AuthProvider({ children } : { children : React.ReactNode }){
    const [accessToken, setAccessToken] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(true)

    let refreshPromise :Promise<void> | null = null

    const refereshAccessToken = () => {
        if(refreshPromise) return refreshPromise
        const api = import.meta.env.VITE_API
        refreshPromise = fetch(`${api}/auth/refresh`,{
            method : "POST",
            credentials : "include"
        })
        .then(res => res.json())
        .then(data =>{
            if(!data.success){
                throw new Error("refreshed failed")
            }
            setAccessToken(data.data.tokens.access)
        }).catch(()=>{
            setAccessToken(null)
        }).finally(()=>refreshPromise = null)
    }

    useEffect(()=>{
        refereshAccessToken()?.finally(()=>{
            setLoading(false)
        })
    },[])

    useEffect(()=>{
        if(!accessToken) return
        const timer = setTimeout(()=>{
            refereshAccessToken()
        }, 14*60*1000)
        return () => clearTimeout(timer)
    },[accessToken])

    return (
        <AuthContext.Provider value={{ accessToken, setAccessToken, loading, setLoading }}>
            {children}
        </AuthContext.Provider>
    )
}