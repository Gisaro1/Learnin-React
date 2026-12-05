import FilterBar from "./FilterBar"
import TaskCounter from "./TaskCounter"
import TaskList from "./TaskList"
import { useState } from "react"

export type FilterStatus = "all" | "active" | "completed";
export interface Task {
  id: number;
  title: string;
  done: boolean;
}
const INITIAL_TASKS: Task[] = [
  { id: 1, title: "Read React Key Concepts Ch. 4", done: true },
  { id: 2, title: "Make Anki cards for useState", done: false },
  { id: 3, title: "Finish Lab 3 sibling filter", done: false },
  { id: 4, title: "Practice 60-second spoken answers", done: false },
];
function App3() {
    const [tasks,setTasks] = useState<Task[]>(INITIAL_TASKS)
    const [filter,setFilter] = useState<FilterStatus>('all')
    const remainingTask = tasks.filter((task) => !task.done).length
    
    const FilteredItems = tasks.filter((task) => {
        if(filter === "active") return !task.done
        if(filter === "completed") return task.done
    })

    const handleToggles = (id:number) => {
        setTasks((prev) => prev.map((task) => task.id === id ? {...task,done:!task.done} : task))
    }
  return (
    <div className="bg-amber-400 h-screen">
        <FilterBar></FilterBar>
        <TaskCounter></TaskCounter>
        <TaskList></TaskList>
    </div>
  )
}

export default App3