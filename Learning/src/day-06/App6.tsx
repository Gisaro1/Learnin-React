import DashboardLayout from "./DashboardLayout"
import { useState } from "react"
import { DashBoardContext } from "./Contex"
function App() {
  const [userName,setUserName] = useState('John Doe')
  const [isOnline,setIsOnline] = useState(true)
  const HandleToggle = () => {
    setIsOnline(prev => !prev)
    setUserName('Gisaro Billy')
    console.log(isOnline)
  }

  return (
    <div className="bg-cyan-600 h-screen font-mono text-2xl text-white font-semibold flex items-center justify-center">
      <DashBoardContext.Provider value={{ userName, isOnline, HandleToggle }}>
        <DashboardLayout ></DashboardLayout>
      </DashBoardContext.Provider>
    </div>
  )
}

export default App