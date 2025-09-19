import { selectTaskMenu, editTaskConfirm } from "../tui/select-task.js";
import { getTask } from "../tui/get-task.js";
import { printTask, notify } from "./utils.js";
import { Task, TaskDTO } from "./task.js";
import { AnswersWithCancel } from "../tui/utils.js";
import { TaskList, toChoices, edit, getTitles } from "../task-list.js";

export async function selectTask(taskList: TaskList, filteredTasks: Task[]) {
  const answer: AnswersWithCancel = await selectTaskMenu(toChoices(filteredTasks));

  if (answer?.cancelled)
    return;

  const task = filteredTasks.find(t => t.title === answer.title);

  if (task == undefined) // impossible with prompts
    return

  printTask(task);

  await editTask(taskList, task);
}

async function editTask(taskList: TaskList, task: Task) {
  const answer: AnswersWithCancel = await editTaskConfirm();

  if (!answer.edit || answer?.cancelled)
    return;

  const editedTask: TaskDTO = await getTask(getTitles(taskList, task.title), task);

  if (editedTask?.cancelled)
    return;

  edit(taskList, task.title, editedTask);
  await notify("Se ha editado la tarea", 2200);
}
