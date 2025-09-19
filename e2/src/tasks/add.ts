import { imt } from "../app.js";
import { getTask } from "../tui/get-task.js"
import { notify } from "./utils.js";
import { insert } from "./task.js";
import { AnswersWithCancel } from "../tui/utils.js";
import { Task } from "./task.js";

export async function addTask() {
  const answer: AnswersWithCancel = await getTask(imt.map(t => t.title));

  if (answer?.cancelled)
    return;

  // FIXME
  const t: Task = {
    title: answer.title,
    description: answer.description,
    status: answer.status,
    difficulty: answer.difficulty,
    createdAt: new Date(),
    updatedAt: new Date(),
    dueDate: answer.dueDate
  };

  insert(t);
  notify("Se ha insertado la tarea", 2200);
}

