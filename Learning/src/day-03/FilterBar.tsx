import type { Dispatch, SetStateAction } from "react"
import type { FilterStatus } from "./App3"

const FILTERS: FilterStatus[] = ["all", "active", "completed"];
function FilterBar({filter,onfilterChange} : {filter:FilterStatus,onfilterChange:Dispatch<SetStateAction<FilterStatus>>}) {
  return (
    <div className="flex gap-4">
      {FILTERS.map((status) => {
        const isActive = filter = status;
        return(
          <button
            key={status}
            type="button"
            onClick={() => onfilterChange(status)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium capitalize transition ${
              isActive
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {status}
          </button>
        )
      })}
    </div>
  )
}

export default FilterBar