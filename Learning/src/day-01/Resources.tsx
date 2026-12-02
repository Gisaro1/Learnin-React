import type{ Resources } from "./types"
function Resources({id,title,category,isAvailable,onInspect}:Resources) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div>
            <div className="mb-2 flex items-center justify-between gap-2">
                <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">{category}</span>
                <span className={`rounded px-2 py-0.5 text-xs font-semibold ${isAvailable ? "bg-emerald-100 text-emerald-800": "bg-rose-100 text-rose-800" }`}>{isAvailable ? "Available" : "Unavailable"}</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">{title}</h3>
        </div>
        <button type="button" disabled={!isAvailable} onClick={() => onInspect(id)} className="mt-4 rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500">Inspect</button>
    </div>
  )
}

export default Resources