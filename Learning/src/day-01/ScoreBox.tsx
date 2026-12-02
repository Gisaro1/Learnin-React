import type { Dispatch, SetStateAction } from "react"

function ScoreBox({setCount}:{setCount:Dispatch<SetStateAction<number>>}) {
    const HandleAdd = () => {
        setCount(prev => prev + 1)
    }
    const HandleDel = () => {
        setCount(prev => prev - 1)
    }
  return (
    <div className="flex gap-48">
        <button onClick={HandleAdd} className="bg-blue-500 p-2 rounded-lg">increase</button>
        <button onClick={HandleDel} className="bg-red-500 p-2 rounded-lg">decrease</button>
    </div>
  )
}

export default ScoreBox