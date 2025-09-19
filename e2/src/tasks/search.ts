import { searchTaskOption } from "../tui/search-task.js";
import { selectTask } from "./select.js"; 
import { notify } from "./utils.js";
import { AnswersWithCancel } from "../tui/utils.js"; 
import { searchInTitlesAndDescriptions, TaskList } from "../task-list.js";

export async function searchTask(taskList: TaskList) {
  const answer: AnswersWithCancel = await searchTaskOption();

  if (answer?.cancelled)
    return;

  const tasksFound = searchInTitlesAndDescriptions(taskList, answer.word);

  if (tasksFound.length === 0)
    return await notify("No se encontraron las tareas...", 2200);

  await selectTask(taskList, tasksFound);
}
