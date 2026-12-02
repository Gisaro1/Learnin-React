import type { ReactNode } from "react"
export interface Resources{
    id:string
    title:string
    category:string
    isAvailable?:boolean
    onInspect: (id: string) => void
}
export interface Modal{
    isOpen:boolean
    title:string
    onClose:() => void
    children:ReactNode
}