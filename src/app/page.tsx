import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { getTasks } from "@/lib/tasks";
import Link from "next/link";

export const dynamic = "force-dynamic";

type HomeProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const status = typeof params.status === "string" ? params.status : undefined;

  const tasks = await getTasks(status);

  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Minhas tarefas</h1>
      <div className="bg-blue-50  border border-blue-100 p-6 rounded-xl shadow-sm">
        <TaskForm />
        <div className="flex justify-between">
          <Link className={`p-2 rounded-2xl hover:bg-gray-200 ${!status ? "font-bold text-black" : "text-gray-500"}`} href="/">Todas</Link>
          <Link className={`p-2 rounded-2xl hover:bg-blue-200 ${status === "pending" ? "font-bold text-blue-600" : "text-gray-500" }`} href="/?status=pending">Pendentes</Link>
          <Link className={`p-2 rounded-2xl hover:bg-red-200 ${status === "completed" ? "font-bold text-red-600" : "text-gray-500"} `} href="/?status=completed">Concluídas</Link>
        </div>
        <TaskList tasks={tasks} />
      </div>
    </main>
  );
}
