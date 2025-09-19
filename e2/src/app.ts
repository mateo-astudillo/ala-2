import { mainMenu } from "./tui/menu.js"; 
import { addTask } from "./tasks/add.js"; 
import { searchTask } from "./tasks/search.js";
import { TaskList } from "./task-list.js";
import { seeTasks } from "./tasks/see.js"; 

export const taskList: TaskList = []; // in memory tasks

(async () => {
  while (true) {
    console.clear()
    const answer = await mainMenu((taskList.length === 0));
    if (answer.action == "exit")
      break;
    switch (answer.action) {
      case "seeTasks":
        await seeTasks(taskList);
        break;
      case "searchTask":
        await searchTask(taskList);
        break;
      case "addTask":
        await addTask(taskList);
        break;
    }
  }
})();
