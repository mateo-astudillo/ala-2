import { seeTasksMenu } from "../tui/see-tasks.js"
import { AnswersWithCancel } from "../tui/utils.js";
import { selectTask } from "../tasks/select.js"
import { filterByStatus, someStatus, TaskList } from "../task-list.js";

export async function seeTasks(taskList: TaskList) {
  const disabled = {
    toDo: !someStatus(taskList, "to do"),
    inProgress: !someStatus(taskList, "in progress"),
    done: !someStatus(taskList, "done"),
  };

  const answer: AnswersWithCancel = await seeTasksMenu(disabled);

  if (answer.filter === "back" || answer?.cancelled)
    return

  await selectTask(taskList, (answer.filter !== "all")
    ? filterByStatus(taskList, answer.filter)
    : taskList
  );
}
