import Auth  from "./pages/Auth"
import Home  from "./pages/Home"
import ProtectedRoutes  from "./pages/ProtectedRoutes"
import { Route, Routes } from "react-router-dom"
export default function App(){
  return(
    <>
      <main className="bg-bg h-screen">
        <Routes>
          <Route element={<ProtectedRoutes/>}>
            <Route path="" element={<Home/>}/>
          </Route>
          <Route path="/auth" element={<Auth/>}/>
        </Routes>
      </main>
    </>
  )
}