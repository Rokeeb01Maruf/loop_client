import { toast } from "sonner"
function App() {
  return (
    <>
      <p className="text-2xl font-bold">Hey</p>
      <button className="bg-blue-500 hover:bg-blue-900 rounded-lg" onClick={() => toast.error('This is a toast')}>
        Show Toast
      </button>
    </>
  )
}

export default App
