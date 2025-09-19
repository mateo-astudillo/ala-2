import { PromptObject, Answers } from "prompts"
import { status, difficulty } from "../tasks/task.js"

// HACK
export function statusIndex(status: status): 0 | 1 | 2 | 3 {
  switch (status) {
    case "to do":
      return 0;
    case "in progress":
      return 1;
    case "done":
      return 2;
    case "cancelled":
      return 3;
  }
}

export function diffucultyIndex(difficulty: difficulty): 0 | 1 | 2 {
  switch (difficulty) {
    case "easy":
      return 0;
    case "medium":
      return 1;
    case "hard":
      return 2;
  }
}

export const hint = "Use las flechas y enter para elegir"

export function validate(value: string) {
  return /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ]+( [a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ]+)*$/.test(value)
    ? true
    : "Solo se permiten letras y números"
}

export function validateTitle(value: string, taskTitles: string[]) {
  if (taskTitles.some(t => t === value))
    return "Ya hay una tarea con ese nombre"
  return validate(value);
}

export type AnswersWithCancel = Answers<string> & { cancelled?: boolean};

export const onCancel = (_prompt: PromptObject, answers: AnswersWithCancel) => {
  answers.cancelled = true;
}


