import { Task } from "@/types/task";

type TaskItemProps = {
  task: Task;
  onDelete: (id: number) => void;
};

export function TaskItem({ task, onDelete }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between py-2">
      <span>{task.title}</span>
      <button onClick={() => onDelete(task.id)}>Apagar</button>
    </li>
  );
}
