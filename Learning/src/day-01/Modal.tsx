import type { Modal } from "./types"
function Modal({isOpen,title,onClose,children}:Modal) {
    if (!isOpen) {
    return null;
    }
  return (
    <div onClick={onclose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div onClick={e => e.stopPropagation()} className="w-full max-w-md rounded-lg bg-white p-6 text-slate-900 shadow-xl">
             <div className="mb-4 flex items-center justify-between border-b pb-3">
                <h2 className="text-lg font-bold">{title}</h2>
                <button type="button" onClick={onClose} className="rounded px-2 py-1 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900">Close</button>
        </div>
        <div className="space-y-2 text-sm text-slate-700">{children}</div>
        </div>
    </div>
  )
}

export default Modal