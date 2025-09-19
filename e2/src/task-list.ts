import { status, Task, TaskDTO } from "./tasks/task.js";

export type TaskList = Task[];

export function getTitles(taskList: TaskList, lastTitle: string = "") {
  const titles: string[] = []
  for (const task of taskList) {
    if (task.title === lastTitle)
      continue;
    titles.push(task.title);
  }
  return titles
}

export function getDescriptions(taskList: TaskList) {
  const descriptions: string[] = []
  for (const task of taskList) {
    descriptions.push(task.description);
  }
  return descriptions
}

export function insert(taskList: TaskList, taskDTO: TaskDTO) {
  const task: Task = {
    title: taskDTO.title,
    description: taskDTO.description,
    status: taskDTO.status,
    difficulty: taskDTO.difficulty,
    createdAt: new Date(),
    updatedAt: new Date(),
    dueDate: taskDTO.dueDate
  };
  task.dueDate.setHours(0, 0, 0, 1)
  taskList.push(task);
}

export function edit(taskList: TaskList, lastTitle: string, taskDTO: TaskDTO) {
  const oldTask = taskList.find(t => t.title === lastTitle);
  if (oldTask == undefined)
    return;

  const task: Task = {
    title: taskDTO.title,
    description: taskDTO.description,
    status: taskDTO.status,
    difficulty: taskDTO.difficulty,
    createdAt: oldTask.createdAt,
    updatedAt: new Date(),
    dueDate: taskDTO.dueDate
  };

  // FIXME findIndex
  const index = taskList.findIndex(t => t.title === lastTitle);
  taskList.splice(index, 1, task);
}

export function someStatus(taskList: TaskList, status: status) {
  for (const task of taskList) {
    if (task.status === status)
      return true
  }
  return false
}

export function toChoices(taskList: TaskList): { title: string, value: string }[] {
  const choices: { title: string, value: string }[] = [];
  for (const task of taskList) {
    choices.push({ title: task.title, value: task.title });
  }
  return choices;
}

export function filterByStatus(taskList: TaskList, status: status) {
  const taskListFiltered: Task[] = [];
  for (const task of taskList) {
    if (task.status === status)
      taskListFiltered.push(task);
  }
  return taskListFiltered;
}

export function searchInTitlesAndDescriptions(taskList: TaskList, word: string) {
  const taskListFiltered: Task[] = [];
  for (const task of taskList) {
    // TODO
    if (task.title === word || task.description === word)
      taskListFiltered.push(task);
  }
  return taskListFiltered;
}
