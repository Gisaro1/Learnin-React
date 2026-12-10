import { createContext,useContext } from "react";
export interface User {
    userName:string
    isOnline:boolean
    HandleToggle:()=>void
}
export const DashBoardContext = createContext<User | undefined>(undefined);
export function useUserContext(){
    const user = useContext(DashBoardContext)

    if(user === undefined){
        throw new Error("something went wrong")
    }
    return user
}