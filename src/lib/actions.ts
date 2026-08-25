"use server";

import { revalidatePath } from "next/cache";
import { createTask, toggleTask, deleteTask } from "./tasks";

export async function addTaskAction(title: string) {
  if (title.trim() === "") return;
  await createTask(title);
  revalidatePath("/");
}

export async function toggleTaskAction(id: number) {
  await toggleTask(id);
  revalidatePath("/");
}

export async function deleteTaskAction(id: number) {
  await deleteTask(id);
  revalidatePath("/");
}
