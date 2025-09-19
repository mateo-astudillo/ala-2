import { mainMenu } from "./tui/menu.js"; 
import { seeTasks } from "./tasks/see.js"; 
import { Task } from "./tasks/task.js";
import { addTask } from "./tasks/add.js"; 
import { searchTask } from "./tasks/search.js";

export const imt: Task[] = [];

(async () => {
  while (true) {
    console.clear()
    const answer = await mainMenu((imt.length === 0));
    if (answer.action == "exit")
      break;
    switch (answer.action) {
      case "seeTasks":
        await seeTasks();
        break;
      case "searchTask":
        await searchTask();
        break;
      case "addTask":
        await addTask();
        break;
    }
  }
})();
