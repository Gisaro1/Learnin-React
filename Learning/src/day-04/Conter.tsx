import { useState,useEffect } from "react"
function Conter() {
    const [count,setCount] = useState(0)
    useEffect(() => {
        function HandleIncrease(event:globalThis.KeyboardEvent){
            if(event.key === "Enter" || event.code === "Space"){
                event.preventDefault();
                setCount(num => num + 1)
            }
        }
        window.addEventListener("keydown",HandleIncrease)
        return() => {
            window.removeEventListener("keydown",HandleIncrease)
        }
    },[])
  return (
    <div className=" bg-amber-400 h-screen flex items-center justify-center flex-col gap-5 font-mono">
    <p className="text-white text-xl">{count}</p>
    </div>
  )
}

export default Conter