import { useState, type ChangeEvent, type KeyboardEvent } from 'react';
import { TodoItem } from '@/entities/todo';
import { Button, FilterTabs, Input } from '@/shared/ui';
import { useJotaiTodo } from '../hooks/useJotaiTodo';

export const JotaiTodoList = () => {
    const [title, setTitle] = useState('');
    const {
        filter,
        filteredTodos,
        stats,
        handleAddTodo,
        handleToggleTodo,
        handleDeleteTodo,
        handleFilterChange,
        handleClearCompleted,
    } = useJotaiTodo();

    const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value);
    };

    const handleAdd = () => {
        handleAddTodo(title);
        setTitle('');
    };

    const handleTitleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
        handleAdd();
        }
    };

    const hasCompleted = stats.completed > 0;

    return (
        <section className="space-y-4">
        <div className="flex gap-2">
            <Input
                value={title}
                onChange={handleTitleChange}
                onKeyDown={handleTitleKeyDown}
                placeholder="What needs to be done?"
                aria-label="New todo title"
            />
            <Button type="button" onClick={handleAdd}>
            Add
            </Button>
        </div>

        <p className="text-sm text-gray-600">
            {stats.active} item{stats.active === 1 ? '' : 's'} left
        </p>

        <FilterTabs value={filter} onChange={handleFilterChange} />

        <ul className="space-y-2">
            {filteredTodos.map((todo) => (
            <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
            />
            ))}
        </ul>

        {hasCompleted && (
            <Button type="button" variant="secondary" onClick={handleClearCompleted}>
                Clear completed
            </Button>
        )}
        </section>
    );
};