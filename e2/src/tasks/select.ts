import { selectTaskMenu, editTaskConfirm } from "../tui/select-task.js";
import { getTask } from "../tui/get-task.js";
import { printTask, notify } from "./utils.js";
import { imt } from "../app.js";
import { edit } from "./task.js";
import { AnswersWithCancel } from "../tui/utils.js";
import { Task } from "./task.js";

export async function selectTask(filteredTasks: Task[]) {

  // FIXME map
  const choices = filteredTasks.map(t => ({
    title: t.title,
    value: t.title
  }));

  const answer: AnswersWithCancel = await selectTaskMenu(choices);

  if (answer?.cancelled)
    return;

  const task = filteredTasks.find(t => t.title === answer.title);

  if (task == undefined) // impossible with prompts
    return

  printTask(task);

  await editTask(task);
}

async function editTask(task: Task) {
  const answer: AnswersWithCancel = await editTaskConfirm();

  if (!answer.edit || answer?.cancelled)
    return;


  // FIXME map
  const taskTitles = imt.map(t => (t.title !== task.title) ? t.title : "");

  const editedTask: AnswersWithCancel = await getTask(taskTitles, task);

  if (editedTask?.cancelled)
    return;


  // FIXME
  const t: Task = {
    title: editedTask.title,
    description: editedTask.description,
    status: editedTask.status,
    difficulty: editedTask.difficulty,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
    dueDate: editedTask.dueDate
  };

  edit(task.title, t);
  await notify("Se ha editado la tarea", 2200);
}
