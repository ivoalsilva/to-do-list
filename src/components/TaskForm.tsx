"use client";

import { useState } from "react";

type TaskFormProps = {
  onAdd: (title: string) => void;
};

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (title.trim() === "") return;

    onAdd(title);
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
