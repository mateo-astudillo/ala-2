import prompts from "prompts";
import { onCancel } from "./utils.js";

export function selectTaskMenu(choices: { title: string, value: string }[]) {
  return prompts(
    {
      type: "select",
      name: "title",
      message: "Estas son tus tareas",
      choices,
      hint: "Usa las flechas y presiona enter en la opción elegida",
    },
    { onCancel }
  );
}

export function editTaskConfirm() {
  return prompts(
    {
      type: "toggle",
      name: "edit",
      message: "¿Desea editar la tarea?",
      initial: false,
      active: "sí",
      inactive: "no"
    },
    { onCancel }
  );
}

