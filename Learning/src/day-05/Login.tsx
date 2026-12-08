import { useState } from "react";

function Preferences() {
  const [wantsNewProdInfo, setWantsNewProdInfo] = useState(false);
  const [wantsProdUpdateInfo, setWantsProdUpdateInfo] = useState(false);

  function handleChangeNewProdPref() {
    setWantsNewProdInfo((prevPref) => !prevPref);
  }

  function handleChangeUpdateProdPref() {
    setWantsProdUpdateInfo((prevPref) => !prevPref);
  }

  return (
    <div className="bg-amber-100 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm border border-fuchsia-500 rounded-lg flex flex-col gap-4 p-6 shadow-sm">
        <label
          htmlFor="pref-new"
          className="flex items-center gap-2.5 text-sm font-medium text-gray-700 cursor-pointer"
        >
          <input
            type="checkbox"
            id="pref-new"
            checked={wantsNewProdInfo}
            onChange={handleChangeNewProdPref}
            className="h-4 w-4 accent-fuchsia-600 rounded border-fuchsia-300"
          />
          <span>New Products</span>
        </label>

        <label
          htmlFor="pref-updates"
          className="flex items-center gap-2.5 text-sm font-medium text-gray-700 cursor-pointer"
        >
          <input
            type="checkbox"
            id="pref-updates"
            checked={wantsProdUpdateInfo}
            onChange={handleChangeUpdateProdPref}
            className="h-4 w-4 accent-fuchsia-600 rounded border-fuchsia-300"
          />
          <span>Product Updates</span>
        </label>
      </div>
    </div>
  );
}

export default Preferences;
