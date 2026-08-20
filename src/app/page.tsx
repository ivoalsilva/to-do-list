import { TaskManager } from "@/components/TaskManager";
import { getTasks } from "@/lib/tasks";

export const dynamic = "force-dynamic"
export default async function Home() {
  const tasks = await getTasks();

  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Minhas tarefas</h1>
      <TaskManager initialTasks={tasks} />
    </main>
  );
}
