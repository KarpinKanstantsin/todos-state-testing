import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import type { TodoFilter, TodoId } from '@/entities/todo';
import {
  filteredTodosAtom,
  todoStatsAtom,
  filterAtom,
  addTodoAtom,
  toggleTodoAtom,
  deleteTodoAtom,
  setFilterAtom,
  clearCompletedAtom,
} from '../model';

export const useJotaiTodo = () => {
    const [filter] = useAtom(filterAtom);
    const filteredTodos = useAtomValue(filteredTodosAtom);
    const stats = useAtomValue(todoStatsAtom);

    const addTodo = useSetAtom(addTodoAtom);
    const toggleTodo = useSetAtom(toggleTodoAtom);
    const deleteTodo = useSetAtom(deleteTodoAtom);
    const setFilter = useSetAtom(setFilterAtom);
    const clearCompleted = useSetAtom(clearCompletedAtom);

    const handleAddTodo = (title: string) => {
        addTodo(title);
    };

    const handleToggleTodo = (id: TodoId) => {
        toggleTodo(id);
    };

    const handleDeleteTodo = (id: TodoId) => {
        deleteTodo(id);
    };

    const handleFilterChange = (nextFilter: TodoFilter) => {
        setFilter(nextFilter);
    };

    const handleClearCompleted = () => {
        clearCompleted();
    };

    return {
        filter,
        filteredTodos,
        stats,
        handleAddTodo,
        handleToggleTodo,
        handleDeleteTodo,
        handleFilterChange,
        handleClearCompleted,
    };
};