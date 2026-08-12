import { TaskManager } from "@/components/TaskManager";

export default function Home() {
  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Minhas tarefas</h1>
      <TaskManager />
    </main>
  );
}
