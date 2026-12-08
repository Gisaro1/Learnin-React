import { useState,useEffect} from "react"
function Conter() {
    const [count,setCount] = useState(0)

    function HandleIncrement(event:React.KeyboardEvent){
        event.preventDefault()
        if(event.key === 'Enter'){
            setCount(prev => prev + 1)
        }
    }
    useEffect(()=> {
      console.log("ipdate")
    },[])
  return (
    <div onKeyDown={HandleIncrement} tabIndex={0} className=" bg-amber-400 h-screen flex items-center justify-center flex-col gap-5 font-mono">
    <p className="text-white text-xl">{count}</p>
    </div>
  )
}

export default Conter