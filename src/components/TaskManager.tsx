"use client";

import { TaskForm } from "./TaskForm";
import { useState } from "react";
import { Task } from "@/types/task";
import { TaskList } from "./TaskList";

type TaskManagerProps = {
  initialTasks: Task[];
};

 export function TaskManager({initialTasks}: TaskManagerProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTask(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title: title,
      completed: false,
      createdAt: new Date(),
    };

    setTasks([...tasks, newTask]);
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  return (
    <div className="bg-blue-50  border border-blue-100 p-6 rounded-xl shadow-sm">
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} />
    </div>
  );
}
