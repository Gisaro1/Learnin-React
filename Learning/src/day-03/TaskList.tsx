import type { Task } from "./App3";

interface TaskListProps {
  items: Task[];
  onToggleTask: (id: number) => void;
}

function TaskList({ items, onToggleTask }: TaskListProps) {
  if (items.length === 0) {
    return (
      <p className="rounded-md bg-slate-50 p-4 text-center text-sm text-slate-500">
        No tasks in this view.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
      {items.map((item) => (
        <li key={item.id} className="p-3">
          <button
            type="button"
            onClick={() => onToggleTask(item.id)}
            className="flex w-full items-center justify-between text-left"
          >
            <span
              className={`text-sm font-medium ${
                item.done ? "text-slate-400 line-through" : "text-slate-900"
              }`}
            >
              {item.title}
            </span>
            <span
              className={`rounded px-2 py-0.5 text-xs font-semibold ${
                item.done
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {item.done ? "Done" : "Active"}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;