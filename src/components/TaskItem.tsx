"use client"

import { Task } from "@/types/task";
import { Trash2 } from "lucide-react";
import { toggleTaskAction , deleteTaskAction } from "@/lib/actions";

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between py-2">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTaskAction(task.id)}
      ></input>
      <span className={task.completed ? "line-through text-gray-400" : ""}>
        {task.title}
      </span>
      <button
        onClick={() => deleteTaskAction(task.id)}
        aria-label="Excluir tarefa"
        className="text-gray-400 transition-colors hover:text-red-500"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
}
