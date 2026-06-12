export type TodoId = string;

export type TodoFilter = 'all' | 'active' | 'completed';

export type Todo = {
    id: TodoId;
    title: string;
    completed: boolean;
    createdAt: number;
};

export type TodoStats = {
    total: number;
    active: number;
    completed: number;
};

export type CreateTodoParams = {
    title: string;
    id?: TodoId;
    createdAt?: number;
};

export type TodoItemProps = {
    todo: Todo;
    onToggle: (id: TodoId) => void;
    onDelete: (id: TodoId) => void;
};