import { Task } from "@/types/task";
import { TaskItem } from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
};

export function TaskList ({tasks}: TaskListProps) {
  return (
    <ul>
        {tasks.map((task) => <TaskItem key={task.id} task={task} />)}
    </ul>
  );
}
