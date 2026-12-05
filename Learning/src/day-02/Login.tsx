import React, { useState } from "react"
function Login() {
    // const [isError,setIsError] = useState('')
    const StateData = useState('')
    const isError = StateData[0]
    const setIsError = StateData[1]
    const EmailEval = (event: React.ChangeEvent<HTMLInputElement>) => {
      const enteredEmail = event.currentTarget.value;
      setIsError(enteredEmail.includes('@') ? '' : 'Enter a valid email');
    }
  return (
    <div className="bg-lime-900 h-screen flex items-center justify-center flex-col">
        <input type="text" onChange={EmailEval}  className="bg-cyan-400 p-4 rounded-md outline-none cursor-pointer text-emerald-900" placeholder="Enters your email" />
        <p className="text-base text-red-600 bg-black/20 h-screen">{isError}</p>
    </div>
  )
}

export default Login