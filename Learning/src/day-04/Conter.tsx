import { useState } from "react"
function Conter() {
    const [count,setCount] = useState(0)
    const [text,setText] = useState('')
    function HandleIncrement(event:React.FormEvent){
        event.preventDefault()
        if(text){
            setCount(num => num + 1)
            setText('')
        }
    }
  return (
    <div className=" bg-amber-400 h-screen flex items-center justify-center flex-col gap-5 font-mono"
    >
        <form action="" onSubmit={HandleIncrement}>
            <input type="text" className="p-3 outline-none cursor-alias bg-white rounded-md" placeholder="try a number ." value={text} onChange={e => setText(e.target.value)} />
        </form>
    <p className="text-white text-xl">{count}</p>
    </div>
  )
}

export default Conter