import { Task } from "@/types/task";
import { Trash2 } from "lucide-react";

type TaskItemProps = {
  task: Task;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
};

export function TaskItem({ task, onDelete, onToggle }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between py-2">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      ></input>
      <span className={task.completed ? "line-through text-gray-400" : ""}>
        {task.title}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        aria-label="Excluir tarefa"
        className="text-gray-400 transition-colors hover:text-red-500"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
}
