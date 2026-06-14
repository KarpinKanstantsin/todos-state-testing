import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoItem } from "./TodoItem";
import type { Todo } from "../model";

const todoFixture: Todo = {
    id: 'todo-1',
    title: 'Task',
    completed: false,
    createdAt: 1_000,
};

describe('TodoItem', () => {
    it('renders todo title', () => {
        const onToggle = jest.fn();
        const onDelete = jest.fn();

        render(<TodoItem todo={todoFixture} onToggle={onToggle} onDelete={onDelete} />);

        expect(screen.getByText('Task')).toBeInTheDocument();
        expect(screen.getByTestId('todo-item-todo-1')).toBeInTheDocument();
    });

    it('calls onToggle when checkbox is clicked', async () => {
        const user = userEvent.setup();
        const onToggle = jest.fn();
        const onDelete = jest.fn();

        render(<TodoItem todo={todoFixture} onToggle={onToggle} onDelete={onDelete} />);

        const checkbox = screen.getByRole('checkbox', {
            name: 'Toggle Task',
        });
        await user.click(checkbox);

        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(onToggle).toHaveBeenCalledWith('todo-1');
        expect(onDelete).not.toHaveBeenCalled();
    });

    it('calls onDelete when Delete button is clicked', async () => {
        const user = userEvent.setup();
        const onToggle = jest.fn();
        const onDelete = jest.fn();

        render(<TodoItem todo={todoFixture} onToggle={onToggle} onDelete={onDelete} />);

        const deleteButton = screen.getByRole('button', {
            name: 'Delete Task',
        });
        await user.click(deleteButton);

        expect(onDelete).toHaveBeenCalledTimes(1);
        expect(onDelete).toHaveBeenCalledWith('todo-1');
        expect(onToggle).not.toHaveBeenCalled();
    });
})