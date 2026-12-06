interface TaskCounterProps {
  remainingCount: number;
  totalCount: number;
}

function TaskCounter({ remainingCount, totalCount }: TaskCounterProps) {
  return (
    <p className="text-sm font-medium text-slate-600">
      {remainingCount} of {totalCount} remaining
    </p>
  );
}

export default TaskCounter;