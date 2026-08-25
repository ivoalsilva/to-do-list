"use client";

import { useState } from "react";
import { addTaskAction } from "@/lib/actions";

export function TaskForm() {
  const [title, setTitle] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (title.trim() === "") return;

    await addTaskAction(title);
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
      <input
        type="text"
        placeholder="Nova tarefa"
        className="min-w-0 flex-1 border rounded px-3 py-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" className="bg-blue-600 text-white rounded px-4">
        Adicionar
      </button>
    </form>
  );
}
