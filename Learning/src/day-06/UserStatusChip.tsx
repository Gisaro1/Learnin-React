import {useUserContext} from "./Contex"
function UserStatusChip() {
    const user = useUserContext()
  return (
    <div className="flex flex-col">
        {user.userName}
        {user.isOnline}
        <button onClick={user.HandleToggle} className="bg-red-500 p-2 rounded-lg hover:bg-red-800 transition-all duration-700 cursor-pointer">Flip</button>
    </div>
  )
}

export default UserStatusChip