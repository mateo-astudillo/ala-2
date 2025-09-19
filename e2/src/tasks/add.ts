import { getTask } from "../tui/get-task.js"
import { notify } from "./utils.js";
import { TaskDTO } from "./task.js";
import { TaskList, insert, getTitles } from "../task-list.js";

export async function addTask(taskList: TaskList) {
  const taskDTO: TaskDTO = await getTask(getTitles(taskList));

  if (taskDTO?.cancelled)
    return;

  insert(taskList, taskDTO);
  notify("Se ha insertado la tarea", 2200);
}

