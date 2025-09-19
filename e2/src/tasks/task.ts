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

export interface TaskDTO {
  title: string,
  description: string,
  status: status,
  difficulty: difficulty,
  dueDate: Date,
  cancelled?: boolean
}
