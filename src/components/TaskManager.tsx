"use client"

import { useState } from "react"
import { Task } from "@/types/task"
import { TaskList } from "./TaskList"

export function TaskManager () {
    const [tasks, setTasks] = useState<Task[]>(
        [
  {
    id: 1,
    title: "Comprar pão",
    completed: false,
    createdAt: new Date()
  }, {
    id:2,
    title: "Estudar typescript",
    completed: true,
    createdAt: new Date()
  }, {
    id:3,
    title: "Estudar faculdade",
    completed: false,
    createdAt: new Date()
  }
]
    )
    return <TaskList tasks={tasks} />
}
