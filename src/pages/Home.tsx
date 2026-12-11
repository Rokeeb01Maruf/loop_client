import type React from "react";

export default function Home() {
  
        const handleInput =(e :React.ChangeEvent<HTMLTextAreaElement>)=>{
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px"
        }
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
                        <div className="w-10 h-10 border border-bg-border rounded-full relative">
                            <div className="absolute bg-online rounded-full w-2 h-2 right-0 bottom-1"></div>
                        </div>
                        <div>
                            <p className="text-white font-semibold">JohnDoe</p>
                            <p className="text-gray font-thin">johndoe@example.com</p>
                        </div>
                    </section>
                    <section className="rounded-full w-8 h-8 border border-bg-border flex justify-center items-center">
                        <img src="/icons/profile.svg" alt="" width={16} />
                    </section>
                </footer>
            </aside>
            <aside className="w-[75%] flex flex-col h-screen text-gray font-inter text-[0.7rem]">
                <header className="bg-bg-primary w-[75%] right-0 fixed top-0 flex justify-between items-center border-b border-bg-border px-5 py-2">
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
                <main></main>
                <footer className="fixed w-[75%] px-5 font-inter text-gray text-[.7rem] bottom-0 bg-bg-primary border-t border-bg-border py-2">
                    <div className="flex gap-x-1 items-center">
                        <textarea rows={1} onChange={handleInput} className="p-2 overflow-hidden resize-none px-4 outline-0 w-full rounded-lg bg-bg-border border border-input" placeholder="Write a text message..."/>
                        <button className="flex text-btn-text bg-btn p-2 rounded-lg font-semibold px-3"><img src="/icons/send.svg" alt="" />Send</button>
                    </div>
                    <p className="font-jetbrains">Real-time WebSocket stream · Text messages only</p>
                </footer>
            </aside>
            {/* <aside className="flex-1/4"></aside> */}
        </main>
    )
}