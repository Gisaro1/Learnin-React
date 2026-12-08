import { useRef} from "react"
function Secret() {
    const passwordCheck = useRef<HTMLInputElement>(null)
    const Passworz = "cccxlvii.347"
    const trialsCount = useRef(0)
    const HandleTrials = (event: React.FormEvent) => {
    event.preventDefault();

    if (passwordCheck.current?.value !== Passworz) {
        if (passwordCheck.current) {
        passwordCheck.current.value = "";
        }
        trialsCount.current += 1; 
        console.log("Failed attempt #:", trialsCount.current);
    } else {
        if (passwordCheck.current) {
        passwordCheck.current.value = "";
        }
        console.log("Password matched!");
    }
}
  return (
    <div className="bg-lime-200 h-screen flex items-center justify-center font-mono">
        <form onSubmit={HandleTrials} className="bg-amber-400 flex flex-col p-6 gap-3 rounded-lg">
            <label htmlFor="">Your Password</label>
            <input ref={passwordCheck} type="password" placeholder="Enter your passowrd!" className="bg-fuchsia-200 rounded-md outline-none border border-fuchsia-500"/>
            <button className="text-start bg-amber-600 w-16 rounded-md hover:bg-amber-300 cursor-pointer p-1 px-2">Check</button>
        </form>
    </div>
  )
}

export default Secret