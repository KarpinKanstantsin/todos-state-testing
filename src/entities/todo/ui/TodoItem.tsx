import { Button } from "@/shared/ui";
import type { TodoItemProps } from "../model";

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
    const handleToggle = () => {
        onToggle(todo.id);
    }

    const handleDelete = () => {
        onDelete(todo.id);
    }

    const titleClassName = todo.completed ? 'line-through text-gray-500' : '';

    return (
        <li
            data-testid={`todo-item-${todo.id}`}
            className="flex items-center gap-3 rounded-md border border-gray-200 bg-white px-3 py-2"
        >
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={handleToggle}
                aria-label={`Toggle ${todo.title}`}
                className="h-4 w-4 rounded border-gray-300"
            />

            <span className={`flex-1 text-sm ${titleClassName}`}>{todo.title}</span>

            <Button
                type="button"
                variant="danger"
                onClick={handleDelete}
                aria-label={`Delete ${todo.title}`}
            >
                Delete
            </Button>
        </li>
    )
}