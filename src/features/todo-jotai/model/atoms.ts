import { atomWithStorage } from "jotai/utils";
import { JOTAI_STORAGE_KEY } from "./constants";
import { atom } from "jotai";
import { filterTodos, getTodoStats, type Todo, type TodoFilter } from "@/entities/todo";
import { addTodoAction, clearCompletedAction, deleteTodoAction, setFilterAction, toggleTodoAction } from "./actions";

export const todosAtom = atomWithStorage<Todo[]>(JOTAI_STORAGE_KEY, []);

export const filterAtom = atom<TodoFilter>('all');

export const filteredTodosAtom = atom((get) =>
    filterTodos(get(todosAtom), get(filterAtom)),
);

export const todoStatsAtom = atom((get) => getTodoStats(get(todosAtom)));
export const addTodoAtom = atom(null, addTodoAction);
export const toggleTodoAtom = atom(null, toggleTodoAction);
export const deleteTodoAtom = atom(null, deleteTodoAction);
export const setFilterAtom = atom(null, setFilterAction);
export const clearCompletedAtom = atom(null, clearCompletedAction);