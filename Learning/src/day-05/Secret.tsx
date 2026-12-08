import { useRef, useState } from "react";

const PASSWORZ = "cccxlvii.347";
const MAX_TRIALS = 3;

function Secret() {
  const passwordCheck = useRef<HTMLInputElement>(null); // here I choosed to use useRef hook just for me toacces the DOM directly
  const resetBtnRef = useRef<HTMLButtonElement>(null);
  const trialsCount = useRef(0);// here it woill be used for counting

  const [isLocked, setIsLocked] = useState(false);
  const [status, setStatus] = useState("");

  const handleTrials = (event: React.FormEvent) => {
    event.preventDefault();
    if (isLocked) return;

    const value = passwordCheck.current?.value ?? "";

    if (passwordCheck.current) {
      passwordCheck.current.value = "";
    }

    if (value === PASSWORZ) {
      trialsCount.current = 0;
      setStatus("Access granted!");
      return;
    }

    trialsCount.current += 1;

    if (trialsCount.current >= MAX_TRIALS) {
      setIsLocked(true);
      setStatus("Locked after 3 failed attempts!");
      setTimeout(() => resetBtnRef.current?.focus(), 0);
    } else {
      setStatus(`Wrong password. Attempt ${trialsCount.current} of ${MAX_TRIALS}.`);
      passwordCheck.current?.focus();
    }
  };

  const handleReset = () => {
    trialsCount.current = 0;
    setIsLocked(false);
    setStatus("");
    if (passwordCheck.current) {
      passwordCheck.current.value = "";
      passwordCheck.current.focus();
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-lime-200 font-mono">
      <form
        onSubmit={handleTrials}
        className="flex flex-col gap-3 rounded-lg bg-amber-400 p-6"
      >
        <label htmlFor="password-input">Your Password</label>
        <input
          id="password-input"
          ref={passwordCheck}
          type="password"
          disabled={isLocked}
          placeholder="Enter your password!"
          className="rounded-md border border-fuchsia-500 bg-fuchsia-200 px-2 py-1 outline-none disabled:opacity-60"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isLocked}
            className="cursor-pointer rounded-md bg-amber-600 px-3 py-1 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Check
          </button>

          {isLocked && (
            <button
              ref={resetBtnRef}
              type="button"
              onClick={handleReset}
              className="cursor-pointer rounded-md bg-white px-3 py-1 hover:bg-gray-100"
            >
              Reset
            </button>
          )}
        </div>

        {status && <p className="text-sm font-semibold">{status}</p>}
      </form>
    </div>
  );
}

export default Secret;