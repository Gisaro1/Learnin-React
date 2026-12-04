import { useState, type Dispatch, type SetStateAction } from "react"

function ScoreBox({setCount,startingScore}:{setCount:Dispatch<SetStateAction<number>>,startingScore:number}) {
    const [localCount,setLocalCount] = useState(startingScore)
    const HandleAdd = () => {
        setCount(prev => prev + 1)
    }
    const HandleDel = () => {
        setCount(prev => prev - 1)
    }
  return (
    <div className="flex flex-col items-center justify-center gap-6 font-mono text-white">
        <p className="bg-red-950 py-4 px-12 rounded-md">{localCount}</p>
        <div className="flex gap-48">
            <button onClick={HandleAdd} className="bg-blue-500 p-2 rounded-lg">increase</button>
            <button onClick={HandleDel} className="bg-red-500 p-2 rounded-lg">decrease</button>
            <button className="bg-green-400 p-2 rounded-md" onClick={() => setLocalCount(startingScore)}>Sync in</button>
        </div>
    </div>
  )
}

export default ScoreBox