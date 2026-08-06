import { Task } from "@/types/task";

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
  return <li>{task.title}</li>
}
