import { useEffect, useState } from "react";

function Fetching() {
  const [endpoint, setEndpoint] = useState("posts");

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/${endpoint}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((json) => console.log(json))
      .catch((error) => console.error("Fetch failed:", error));
  }, [endpoint]);

  return (
    <div className="bg-fuchsia-500 h-screen text-2xl text-white font-mono flex flex-col items-center justify-center font-bold">
        <button></button>
      <p onClick={() => setEndpoint("users")}>
        {endpoint}
      </p>
    </div>
  );
}

export default Fetching;
