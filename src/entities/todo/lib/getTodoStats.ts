import type { Todo, TodoStats } from "../model";

export const getTodoStats = (todos: Todo[]): TodoStats => {
    const completed = todos.filter((todo) => todo.completed).length;

    return {
        total: todos.length,
        active: todos.length - completed,
        completed,
    };
}