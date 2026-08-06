import { Task } from "@/types/task";
import { TaskList } from "@/components/TaskList";

const tasks: Task[] = [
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
];

export default function Home() {
  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Minhas tarefas</h1>
      <TaskList tasks={tasks}/>
    </main>
  )
}
console.log(Home)
