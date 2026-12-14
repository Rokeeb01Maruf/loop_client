import type React from "react";
import { useEffect, useRef, useState } from "react"
import { connectWebSocket } from "../../utils/websocket"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

interface user{
    id : string,
    username : string,
    email : string
}

export default function Home() {
    const [user, setUser] = useState<user | null>(null)
    const navigate = useNavigate()

    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        e.target.style.height = "auto";
        e.target.style.height = e.target.scrollHeight + "px"
    }

    const { accessToken, setAccessToken } = useAuth()
    const socketRef = useRef<WebSocket | null>(null);
    
    useEffect(()=>{
        const socket = connectWebSocket();
        socketRef.current = socket;

        socket.onopen =()=>{
            socket.send(JSON.stringify({
                type : "Auth",
                token : accessToken
            }))

            socket.onmessage =(message)=>{
                const data = JSON.parse(message.data)
                if(data && data.type === "Auth"){
                    if(data.success === false || !data.user){
                        setAccessToken(null)
                        navigate("/auth", {replace : true})
                    }else{
                        setUser(data.user)
                    }
                }
            }
        }

        socket.onclose =(event)=>{
            console.log("Close reason:", event.reason);
            console.log("Close code:", event.code);
        }

        socket.onerror =(error)=>{
            console.log("web sokcet error", error)
        }

        return ()=>{
            socketRef.current?.close()
        }
    },[])

    useEffect(()=>{
        if(!accessToken || !socketRef.current) return;
        const socket = socketRef.current
        socket.onopen =()=>{
            socket.send(JSON.stringify({
                type : "Auth",
                token : accessToken
            }))

            socket.onmessage =(message)=>{
                const data = JSON.parse(message.data)
                if(data && data.type === "Auth"){
                    if(data.success === false || !data.user){
                        setAccessToken(null)
                        navigate("/auth", {replace : true})
                    }else{
                        setUser(data.user)
                    }
                }
            }
        }
    },[accessToken])
    return (
        <main className="flex items-center divide-x divide-bg-border">
            <aside className="w-[25%] flex flex-col justify-between h-screen bg-bg-primary">
                <header className="font-inter">
                    <header className="flex justify-between h-fit items-center border-b px-5 py-4 border-bg-border">
                        <img src="/icons/loopy.svg" alt="" />
                        <p className="font-jetbrains text-gray">WS</p>
                    </header>
                    <main className="mt-5">
                        <section className="flex mx-5 flex-col bg-input rounded-lg border border-bg-border gap-x-2 p-2">
                            <div className="flex font-inter justify-between items-center text-white">
                                <p className="font-semibold">Chatroom</p>
                                <p className="text-online font-light flex items-center text-[0.7rem] gap-x-1">
                                    <span className="w-2 h-2 rounded-full bg-online"></span>
                                    <span className="text-online-lgt">Connected</span>
                                </p>
                            </div>
                            <p className="text-gray text-xs">Text messages only</p>
                        </section>
                        <section className="mt-5 pt-2 border-t border-bg-border">
                            <div className="flex mx-5 justify-between text-[.7rem]">
                                <p className="text-gray">PARTICIPANTS</p>
                                <p className="text-online-lgt font-jetbrains">14 online</p>
                            </div>
                            <div className="mx-5 mt-5 text-[.7rem] flex items-center justify-between">
                                <section className="flex items-center gap-x-2">
                                    <div className="w-6 h-6 border border-bg-border rounded-full relative">
                                        <div className="absolute bg-online rounded-full w-1 h-1 right-0 bottom-0.5"></div>
                                    </div>
                                    <p className="text-white">JohnDoe(you)</p>
                                </section>
                                <p className="text-online-lgt">Online</p>
                            </div>
                        </section>
                    </main>
                </header>
                <footer className="text-[.7rem] cursor-pointer p-2 border-t border-bg-border flex items-center justify-between">
                    <section className="flex gap-x-2 items-center">
                        <div className="w-10 text-gray flex justify-center items-center font-semibold text-base h-10 border border-bg-border rounded-full relative">
                            {user?.username[0].toLocaleLowerCase()}
                            <div className="absolute bg-online rounded-full w-2 h-2 right-0 bottom-1"></div>
                        </div>
                        <div>
                            <p className="text-white font-semibold">{user?.username.toLowerCase()}</p>
                            <p className="text-gray font-thin">{user?.email.toLowerCase()}</p>
                        </div>
                    </section>
                    <section className="rounded-full w-8 h-8 border border-bg-border flex justify-center items-center">
                        <img src="/icons/profile.svg" alt="" width={16} />
                    </section>
                </footer>
            </aside>
            <aside className="w-[75%] flex flex-col h-screen text-gray font-inter text-[0.7rem]">
                <header className="bg-bg-primary z-5 w-[75%] right-0 fixed top-0 flex justify-between items-center border-b border-bg-border px-5 py-2">
                    <section>
                        <h4 className="text-white font-semibold font-plus text-lg">Chatroom</h4>
                        <p>Real-time WebSocket stream · Text messages only</p>
                    </section>
                    <section className="flex items-center gap-x-2.5">
                        <div className="flex items-center rounded-2xl gap-x-2 font-jetbrains bg-green px-2.5">
                            <div className="w-2 h-2 bg-online rounded-full"></div>
                            <p className="text-online-lgt">14 online</p>
                        </div>
                        <button className="flex border border-bg-border items-center gap-x-1 rounded-lg px-2 py-1 text-white cursor-pointer">
                            <img src="/icons/profile.svg" alt="" />
                            profile
                        </button>
                    </section>
                </header>
                <main className="mt-20 text-white font-inter z-1 mx-5 flex text-[.7rem] flex-col gap-y-2">
                    <section className="w-full flex justify-start">
                        <section className="max-w-[70%] flex items-end gap-x-2">
                            <div className="w-6 h-6 border border-bg-border rounded-full relative">
                                <div className="absolute bg-online rounded-full w-1 h-1 right-0 bottom-0.5"></div>
                            </div>
                            <div className="flex flex-col">
                                <div className="flex items-center gap-x-1">
                                    <p className="">JohnDoe</p>
                                    <p className="text-gray font-jetbrains">12:30 AM</p>
                                </div>
                                <p className="w-fit bg-input border border-bg-border rounded-lg p-1">Morning everyone! Just hooked up the WebSocket reconnect handler on my local branch.</p>
                            </div>
                        </section>
                    </section>
                    <section className="w-full flex justify-end">
                        <section className="max-w-[70%] flex flex-row-reverse items-end gap-x-2">
                            <div className="w-6 h-6 border border-bg-border rounded-full relative">
                                <div className="absolute bg-online rounded-full w-1 h-1 right-0 bottom-0.5"></div>
                            </div>
                            <div className="flex flex-col items-end">
                                <div className="flex items-center gap-x-1">
                                    <p className="">therealman</p>
                                    <p className="text-gray font-jetbrains">12:30 AM</p>
                                </div>
                                <p className="w-fit bg-btn text-btn-text border border-bg-border rounded-lg p-1">Morning everyone! Just hooked up the WebSocket reconnect handler on my local branch.</p>
                            </div>
                        </section>
                    </section>
                </main>
                <footer className="fixed w-[75%] px-5 font-inter text-gray text-[.7rem] bottom-0 bg-bg-primary border-t border-bg-border py-2">
                    <div className="flex gap-x-1 items-center">
                        <textarea rows={1} onChange={handleInput} className="p-2 overflow-hidden resize-none px-4 outline-0 w-full rounded-lg bg-bg-border border border-input" placeholder="Write a text message..." />
                        <button className="flex cursor-pointer hover:bg-indigo-500 text-btn-text bg-btn p-2 rounded-lg font-semibold px-3"><img src="/icons/send.svg" alt="" />Send</button>
                    </div>
                    <p className="font-jetbrains">Real-time WebSocket stream · Text messages only</p>
                </footer>
            </aside>
            {/* <aside className="flex-1/4"></aside> */}
        </main>
    )
}