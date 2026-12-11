export default function Loading() {
    return (
        <main className="w-full h-screen flex animate-pulse">
            <aside className="w-[25%] h-full border-r p-2 border-bg-border flex flex-col justify-between">
                <div className="flex flex-col gap-y-2">
                    <div className="w-full h-10 rounded-lg bg-gray-900"></div>
                    <div className="w-full h-3 rounded-lg bg-gray-900"></div>
                    <div className="w-full h-3 rounded-lg bg-gray-900"></div>
                </div>
                <div className="w-full h-[50%] bg-gray-900 rounded-lg"></div>
                <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-900"></div>
                    <div className="flex w-full flex-col gap-y-2">
                        <div className="w-full h-3 rounded-lg bg-gray-900"></div>
                        <div className="w-full h-3 rounded-lg bg-gray-900"></div>
                    </div>
                </div>
            </aside>
            <aside className="w-[75%] flex flex-col">
                <div className="h-15 border-b border-bg-border flex flex-col gap-y-2 py-2.5 px-5">
                    <div className="w-[50%] h-2.5 rounded-full bg-gray-900"></div>
                    <div className="w-[75%] h-2.5 rounded-full bg-gray-900"></div>
                    <div className="w-[50%] h-2.5 rounded-full bg-gray-900"></div>
                </div>
                <div className="py-2.5 px-5 mt-3 flex flex-col gap-y-2">
                    <div className="w-[75%]">
                        <div className="flex items-end gap-x-2">
                            <div className="w-10 h-10 rounded-full bg-gray-900"></div>
                            <div className="w-full flex flex-col gap-y-2">
                                <div className="h-3 w-[25%] rounded-full bg-gray-900"></div>
                                <div className="h-3 w-[75%] rounded-full bg-gray-900"></div>
                            </div>
                        </div>
                    </div>
                    <div className="w-[75%]">
                        <div className="flex items-end gap-x-2">
                            <div className="w-10 h-10 rounded-full bg-gray-900"></div>
                            <div className="w-full flex flex-col gap-y-2">
                                <div className="h-3 w-[25%] rounded-full bg-gray-900"></div>
                                <div className="h-3 w-[75%] rounded-full bg-gray-900"></div>
                            </div>
                        </div>
                    </div>
                    <div className="w-[75%]">
                        <div className="flex items-end gap-x-2">
                            <div className="w-10 h-10 rounded-full bg-gray-900"></div>
                            <div className="w-full flex flex-col gap-y-2">
                                <div className="h-3 w-[25%] rounded-full bg-gray-900"></div>
                                <div className="h-3 w-[75%] rounded-full bg-gray-900"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </main>
    )
}