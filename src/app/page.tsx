import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { getTasks } from "@/lib/tasks";

export const dynamic = "force-dynamic";
export default async function Home() {
  const tasks = await getTasks();

  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Minhas tarefas</h1>
      <div className="bg-blue-50  border border-blue-100 p-6 rounded-xl shadow-sm">
        <TaskForm/>
        <TaskList tasks={tasks} />
      </div>
    </main>
  );
}
