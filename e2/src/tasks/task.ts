import { imt } from "../app.js";

export type status = "done" | "in progress" | "to do" | "cancelled";
export type difficulty = "hard" | "medium" | "easy";

export interface Task {
  title: string,
  description: string,
  status: status,
  difficulty: difficulty,
  createdAt: Date,
  updatedAt: Date,
  dueDate: Date,
}

export function insert(task: Task) {
  task.dueDate.setHours(0, 0, 0, 1)
  task.createdAt = new Date();
  task.updatedAt = new Date();
  imt.push(task);
}

export function edit(lastTitle: string, task: Task ) {
  const index = imt.findIndex(t => t.title === lastTitle);
  task.updatedAt = new Date();
  imt.splice(index, 1, task);
}
