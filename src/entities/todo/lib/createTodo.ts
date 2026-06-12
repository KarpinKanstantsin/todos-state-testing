import type { CreateTodoParams, Todo } from "../model";

export const createTodo = ({ title, id, createdAt }: CreateTodoParams): Todo | null => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) return null;

    return {
        id: id ?? crypto.randomUUID(),
        title: trimmedTitle,
        completed: false,
        createdAt: createdAt ?? Date.now(),
    };
}