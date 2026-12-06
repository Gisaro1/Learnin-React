import React, { useState } from "react"
function Conter() {
    const [count,setCount] = useState(0)
    function HandleIncrement(event:React.KeyboardEvent){
        event.preventDefault()
        if(event.key === "Enter"){
            setCount(num => num + 1)
        }
    }
  return (
    <div className=" bg-amber-400 h-screen flex items-center justify-center flex-col gap-5 font-mono" onKeyDown={HandleIncrement} tabIndex={0}>
    <p className="text-white text-xl">{count}</p>
    </div>
  )
}

export default Conter