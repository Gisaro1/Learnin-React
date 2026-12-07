import { useState } from "react"
interface Student{
    id:number
    name:string
    age:number
    score:number
}
const STUDENTS:Student[] = [
  { id: 1, name: "Alice", age: 50, score: 80 },
  { id: 2, name: "Brian", age: 19, score: 45 },
  { id: 3, name: "Eric", age: 25, score: 50 },
  { id: 4, name: "David", age: 20, score: 49 },
];
function Sort() {
  const [isOpen,setIsOpen] = useState(false)
    const [text,setText] = useState<Student[]>(STUDENTS)
    function HandleAll(event:React.MouseEvent){
      event.preventDefault()
      setText(STUDENTS)
      setIsOpen((prev) => !prev)
    }
    function HandleAge(event:React.SyntheticEvent){
      event.preventDefault()
      setText(text.sort((a,b) => a.age - b.age ))
      setIsOpen(prev => !prev)
    }
    function HandlePass(event:React.SyntheticEvent){
      event.preventDefault()
      setText(text.filter(char => char.score >= 50))
      setIsOpen(prev => !prev)
    }
    function HandleFail(event:React.SyntheticEvent){
      event.preventDefault()
      setText(text.filter(char => char.score < 50))
      setIsOpen(prev => !prev)
    }
  return (
<div className="bg-cyan-500 min-h-screen text-lg font-mono flex flex-col gap-8 items-center justify-center p-4">
  <div className="flex gap-4">
    <button onClick={HandleAge} className="bg-indigo-600 px-3 py-2 rounded-md text-lime-300 hover:bg-indigo-950 transition-all duration-300 cursor-pointer">
      Age
    </button>
    <button onClick={HandleAll} className="bg-indigo-600 px-3 py-2 rounded-md text-lime-300 hover:bg-indigo-950 transition-all duration-300 cursor-pointer">
      All
    </button>
    <button onClick={HandlePass} className="bg-indigo-600 px-3 py-2 rounded-md text-lime-300 hover:bg-indigo-950 transition-all duration-300 cursor-pointer">
      Passed
    </button>
    <button onClick={HandleFail} className="bg-indigo-600 px-3 py-2 rounded-md text-lime-300 hover:bg-indigo-950 transition-all duration-300 cursor-pointer">
      Failed
    </button>
  </div>

   {isOpen?  <div className="bg-black/50 text-white w-full max-w-md p-6 rounded-md">
   <ul>{text.map((Char) => (
      <li key={Char.id}>{Char.name} is {Char.age} years old</li>
    ))}</ul> 
  </div>: ''}
</div>

  )
}

export default Sort