import UserStatusChip from "./UserStatusChip"
function TopBar() {
  return (
    <div className="bg-lime-400 flex items-center flex-col justify-center h-32 w-64 rounded-2xl">
        <h1>Workspace</h1>
        <UserStatusChip></UserStatusChip>
    </div>
  )
}

export default TopBar