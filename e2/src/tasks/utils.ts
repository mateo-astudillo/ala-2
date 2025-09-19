import { Task, status, difficulty } from "./task.js";

// HACK
function statusLabels(status: status): string {
  switch (status) {
    case "done":
      return "Terminada";
    case "in progress":
      return "Pendiente";
    case "to do":
      return "En curso";
    case "cancelled":
      return "Cancelada";
  }
}

function diffucultyLabels(difficulty: difficulty): string {
  switch (difficulty) {
    case "easy":
      return "Fácil";
    case "medium":
      return "Medio";
    case "hard":
      return "Difícil";
  }
}

export function printTask(task: Task) {
  console.log(`Título: ${task.title}` +
    `\nDescripción: ${task.description}` +
    `\nEstado: ${statusLabels(task.status)}` +
    `\nDificultad: ${diffucultyLabels(task.difficulty)}` +
    `\nVencimiento: ${task.dueDate.toLocaleString("es-ES")}` +
    `\nCreación: ${task.createdAt.toLocaleString("es-ES")}` +
    `\nModificación: ${task.updatedAt.toLocaleString("es-ES")}`
  );
}

export async function notify(message: string, time: number) {
  // console.clear();
  console.log(message);
  await new Promise(resolve => setTimeout(resolve, time));
}


