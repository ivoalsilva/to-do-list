import { pool } from "./db";
import { Task } from "@/types/task";

export async function getTasks(status?: string): Promise<Task[]> {
  let sql = "SELECT id, title, completed, created_at FROM tasks";

  if (status === "pending") {
    sql += " WHERE completed = false";
  } else if(status === "completed") {
    sql += " WHERE completed = true"
  }

  sql += " ORDER BY created_at DESC";
  const result = await pool.query(sql);

  return result.rows.map((row) => ({
    id: row.id,
    title: row.title,
    completed: row.completed,
    createdAt: row.created_at,
  }));
}

export async function createTask(title: string): Promise<Task> {
  const result = await pool.query(
    "INSERT INTO tasks (title) VALUES ($1) RETURNING id, title, completed, created_at",
    [title],
  );

  const row = result.rows[0];

  return {
    id: row.id,
    title: row.title,
    completed: row.completed,
    createdAt: row.created_at,
  };
}

export async function toggleTask(id: number): Promise<void> {
  await pool.query("UPDATE tasks SET completed = NOT completed WHERE id = $1", [
    id,
  ]);
}

export async function deleteTask(id: number): Promise<void> {
  await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
}
