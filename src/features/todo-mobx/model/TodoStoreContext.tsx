import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { TodoStore } from './TodoStore';

const TodoStoreContext = createContext<TodoStore | null>(null);

type TodoStoreProviderProps = {
	children: ReactNode;
	store?: TodoStore;
};

export const TodoStoreProvider = ({ children, store }: TodoStoreProviderProps) => {
	const value = useMemo(() => store ?? new TodoStore(), [store]);

	return (
		<TodoStoreContext.Provider value={value}>
			{children}
		</TodoStoreContext.Provider>
	);
};

export const useTodoStoreContext = () => {
	const store = useContext(TodoStoreContext);
	if (!store) {
		throw new Error('TodoStoreProvider is missing');
	}
	return store;
};
