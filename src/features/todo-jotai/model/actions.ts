import { createTodo, type TodoFilter, type TodoId } from "@/entities/todo";
import type { Setter } from "jotai";
import type { Getter } from "jotai";
import { todosAtom, filterAtom } from "./atoms";

export const addTodoAction = (get: Getter, set: Setter, title: string): void => {
    const todo = createTodo({ title });

    if (!todo) return;

    set(todosAtom, [...get(todosAtom), todo]);
};

export const toggleTodoAction = (get: Getter, set: Setter, id: TodoId): void => {
    set(
        todosAtom,
        get(todosAtom).map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
    )
}

export const deleteTodoAction = (get: Getter, set: Setter, id: TodoId): void => {
    set(
        todosAtom,
        get(todosAtom).filter((todo) => todo.id !== id),
    );
};

export const setFilterAction = (_get: Getter, set: Setter, filter: TodoFilter): void => {
    set(filterAtom, filter);
};

export const clearCompletedAction = (get: Getter, set: Setter): void => {
    set(
        todosAtom,
        get(todosAtom).filter((todo) => !todo.completed),
    );
  };