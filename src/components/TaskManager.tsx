"use client";

import { TaskForm } from "./TaskForm";
import { useState } from "react";
import { Task } from "@/types/task";
import { TaskList } from "./TaskList";

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Comprar pão",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 2,
      title: "Estudar typescript",
      completed: true,
      createdAt: new Date(),
    },
    {
      id: 3,
      title: "Estudar faculdade",
      completed: false,
      createdAt: new Date(),
    },
  ]);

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
    <div>
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} />
    </div>
  );
}
