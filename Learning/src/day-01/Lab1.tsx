import { useState } from "react"
function Lab1() {
  const [count,setCount] = useState(0)
  const [text,setText] = useState('')
  const fullName = 'John Peter'
  const HandleIncrement = (event:React.MouseEvent | React.FormEvent) => {
    event.preventDefault()
    if(!text.trim()){
      return;
    } else if(text.trim() === fullName){
      setCount(prev => prev + 1)
    }
    setText('')
  }
  return (
    <form onSubmit={HandleIncrement} className="bg-white rounded-md font-mono font-semibold flex flex-col gap-5 p-8">
      <input type="text" placeholder="username" value={text} onChange={e => setText(e.target.value)} className="bg-amber-300 outline-none p-3 rounded-lg"/>
      <button type="submit" className="bg-lime-500 p-2 rounded-md">Verify</button>
      <p className="flex items-center justify-center">{count}</p>
    </form>
  )
}

export default Lab1