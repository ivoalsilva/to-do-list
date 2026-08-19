import { pool } from "./db";
import { Task } from "@/types/task";

export async function getTasks(): Promise<Task[]> {
    const result = await pool.query(
        "SELECT id, title, completed, created_at FROM tasks ORDER BY created_at DESC",
    );

    return result.rows.map((row) => ({
        id: row.id,
        title: row.title,
        completed: row.completed,
        createdAt: row.created_at,
    }));
}

