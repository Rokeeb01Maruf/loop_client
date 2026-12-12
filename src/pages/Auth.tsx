import { useState } from "react"
import { toast } from "sonner"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

export default function Auth() {
    const [signup, setSignup] = useState(false)
    const [overlay, setOverlay] = useState(false)
    const [submit, setSubmit] = useState(false)
    const navigate = useNavigate()
    const { setAccessToken } = useAuth()

    const handleSignin = async(e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmit(true)
        setOverlay(true)
        const formData = new FormData(e.target)
        const data = {email : String(formData.get("email")), password : String(formData.get("password"))}
        if(!data.email || !data.email.includes("@")){
            toast.error("please provide a valid email")
            setSubmit(false)
            setOverlay(false)
            return
        }else if(!data.password || data.password.length < 8){
            toast.error("please provide a password of at least 8 charcter long")
            setSubmit(false)
            setOverlay(false)
            return
        }

        const api = import.meta.env.VITE_API
        fetch(`${api}/auth/signin`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials : "include",
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(data => {
                if (!data.success) {
                    setSubmit(false)
                    setOverlay(false)
                    if (data.errors === "invalid email or password") {
                        toast.error("Invalid email or password")
                    }else if (data.errors === "internal server error") {
                        toast.error("something went wrong, please try again")
                    }
                } else {
                    const accessToken = data.data.tokens.access
                    setAccessToken(accessToken)
                    navigate("/", { replace: true })
                }
            })
            .catch(err => {
                setSubmit(false)
                setOverlay(false)
                console.log(err)
                toast.error("connection error")
            })
    }

    const handleSignup = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmit(true)
        setOverlay(true)
        const formData = new FormData(e.target)
        const data = { username: formData.get("username"), email: String(formData.get("email")), password: String(formData.get("password")) }

        if (!data.username || !String(data.username)) {
            toast.error("please provide a valid username")
            console.log(data.username)
            setSubmit(false)
            setOverlay(false)
            return
        } else if (!data.email || !data.email.includes("@")) {
            toast.error("please provide a valid email")
            setSubmit(false)
            setOverlay(false)
            return
        } else if (!data.password || data.password.length < 8) {
            toast.error("please provide a password of at least 8 charcter long")
            setSubmit(false)
            setOverlay(false)
            return
        }
        const api = import.meta.env.VITE_API
        fetch(`${api}/auth/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials : "include",
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(data => {
                if (!data.success) {
                    setSubmit(false)
                    setOverlay(false)
                    if (data.errors === "you are not to perform this action") {
                        toast.error("Your account has been disabled pls contact for support")
                    } else if (data.errors === "user already signup with this email") {
                        setSignup(false)
                        toast.error("user already exist, proceed to signin")
                    } else if (data.errors === "internal server error") {
                        toast.error("something went wrong, please try again")
                    }
                } else {
                    const accessToken = data.data.tokens.access
                    setAccessToken(accessToken)
                    navigate("/", { replace: true })
                }
            })
            .catch(err => {
                setSubmit(false)
                setOverlay(false)
                console.log(err)
                toast.error("connection error")
            })
    }
    return (
        <section className="w-fill h-screen flex relative">
            <div className="flex justify-between w-full items-center absolute top-10 px-32">
                <img src="/icons/loopy.svg" alt="" />
                <p className="font-jetbrains text-gray">WebSocket Chat</p>
            </div>
            {
                overlay ? (
                    <div className="w-screen z-5 h-screen absolute top-0 left-0"></div>
                ) : null
            }
            {
                signup ? (
                    <section className="flex p-6 w-fit h-fit rounded-2xl m-auto text-bg-primary border border-bg-border">
                        <form onSubmit={handleSignup} className="text-gray font-inter text-[0.7rem]" action="" method="post">
                            <header>
                                <h2 className="font-plus text-p-white text-3xl">Create your account</h2>
                                <p className="">Pick a username to appear beside your messages</p>
                            </header>
                            <main className="mt-3 flex flex-col gap-y-2.5 pb-5">
                                <label htmlFor="username" className="relative">
                                    <p>Username</p>
                                    <input className="bg-input border pl-5 py-1 placeholder:text-holder border-bg-border w-full rounded-sm" placeholder="mayachen" type="text" id="username" name="username" />
                                    <img className="absolute left-1 top-6" src="./icons/username.svg" width={12} alt="" />
                                </label>
                                <label htmlFor="email" className="relative">
                                    <p>Email</p>
                                    <input className="bg-input border pl-5 py-1 placeholder:text-holder border-bg-border w-full rounded-sm" placeholder="maya@loopy.dev" type="email" id="email" name="email" />
                                    <img className="absolute left-1 top-6" src="./icons/mail.svg" width={12} alt="" />
                                </label>
                                <label htmlFor="password" className="relative">
                                    <p>Password</p>
                                    <input className="bg-input border pl-5 py-1 placeholder:text-holder border-bg-border w-full rounded-sm" placeholder="Create a password" type="password" id="password" name="password" />
                                    <img className="absolute left-1 top-6" src="./icons/encrypt.svg" width={12} alt="" />
                                </label>
                                {
                                    submit ? (<button type="button" className="w-full cursor-not-allowed bg-btn-text rounded-sm py-2 flex">
                                        <div className="w-2 h-2 mx-auto animate-spin rounded-full border-2 border-btn border-t-btn-text"></div>
                                    </button>) : (
                                        <button type="submit" className="w-full duration-300 transition-all bg-btn py-1 cursor-pointer hover:bg-btn-text hover:text-white rounded-sm text-btn-text">Create account</button>
                                    )
                                }
                            </main>
                            <footer className="flex justify-center border-t border-bg-border pt-3 items-center">
                                <p>Already have an account?</p>
                                <button type="button" onClick={() => setSignup(false)} className="text-btn text-[0.7rem] cursor-pointer">Sign in</button>
                            </footer>
                        </form>
                    </section>
                ) : (
                    <section className="flex p-6 w-fit h-fit rounded-2xl m-auto text-bg-primary border border-bg-border">
                        <form className="text-gray font-inter text-[0.7rem]" action="" method="post" onSubmit={handleSignin}>
                            <header>
                                <h2 className="font-plus text-p-white text-3xl">Sign in to Loopy</h2>
                                <p className="">Enter your email and password to join the live chatroom.</p>
                            </header>
                            <main className="mt-3 flex flex-col gap-y-2.5 pb-5">
                                <label htmlFor="email" className="relative">
                                    <p>Email</p>
                                    <input className="bg-input border pl-5 py-1 placeholder:text-holder border-bg-border w-full rounded-sm" placeholder="maya@loopy.dev" type="email" id="email" name="email" />
                                    <img className="absolute left-1 top-6" src="./icons/mail.svg" width={12} alt="" />
                                </label>
                                <label htmlFor="password" className="relative">
                                    <p>Password</p>
                                    <input className="bg-input border pl-5 py-1 placeholder:text-holder border-bg-border w-full rounded-sm" placeholder="Create a password" type="password" id="password" name="password" />
                                    <img className="absolute left-1 top-6" src="./icons/encrypt.svg" width={12} alt="" />
                                </label>
                                {
                                    submit ? (<button type="button" className="w-full cursor-not-allowed bg-btn-text rounded-sm py-2 flex">
                                        <div className="w-2 h-2 mx-auto animate-spin rounded-full border-2 border-btn border-t-btn-text"></div>
                                    </button>) : (
                                        <button type="submit" className="w-full duration-300 transition-all bg-btn py-1 cursor-pointer hover:bg-btn-text hover:text-white rounded-sm text-btn-text">sign in</button>
                                    )
                                }
                            </main>
                            <footer className="flex justify-center border-t border-bg-border pt-3 items-center">
                                <p>New to Loopy?</p>
                                <button type="button" onClick={() => setSignup(true)} className="text-btn text-[0.7rem] cursor-pointer">Create an account</button>
                            </footer>
                        </form>
                    </section>
                )
            }
        </section>
    )
}