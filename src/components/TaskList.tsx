import { Task } from "@/types/task";
import { TaskItem } from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  onDelete: (id: number) => void;
};

export function TaskList ({tasks, onDelete}: TaskListProps) {
  return (
    <ul>
        {tasks.map((task) => <TaskItem key={task.id} task={task} onDelete={onDelete} />)}
    </ul>
  );
}
