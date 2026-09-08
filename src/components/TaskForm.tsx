"use client";

import { useState, useTransition } from "react";
import { addTaskAction } from "@/lib/actions";

export function TaskForm() {
  const [title, setTitle] = useState("");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (title.trim() === "") return;

    setError(null);
    startTransition(async () => {
      try {
        await addTaskAction(title);
        setTitle("");
      } catch {
        setError("Não foi possível salvar a tarefa");
      }
    });
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Nova tarefa"
          className="min-w-0 flex-1 border rounded px-3 py-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-600 text-white rounded px-4 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Adicionando..." : "Adicionar"}
        </button>
      </form>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </>
  );
}
