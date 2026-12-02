import Lab1 from "./Lab1"
import { useState } from "react"
// import Lab2 from "./Lab2"
import ScoreBox from "./ScoreBox"
function App1() {
  const [startingScore,setStartingScore] = useState(0)
  const HandleIncrement = () => {
    setStartingScore(prev => prev + 5)
  }
  const HandleReset = () => {
    setStartingScore(prev => prev * 0)
  }
  return (
    <div className="bg-cyan-800 h-screen flex items-center justify-center flex-col gap-8">
        <Lab1></Lab1>
        <ScoreBox setCount = {setStartingScore}></ScoreBox>
        <div className="flex gap-8 items-center">
          <button onClick={HandleIncrement} className="bg-pink-500 p-2 rounded-lg">Add 5</button>
          <h1 className="bg-white w-42 p-2 rounded-lg flex items-center justify-center">{startingScore}</h1>
          <button onClick={HandleReset} className="bg-indigo-500 p-2 rounded-lg">Reset</button>
        </div>
        {/* <Lab2></Lab2> */}
    </div>
  )
}

export default App1