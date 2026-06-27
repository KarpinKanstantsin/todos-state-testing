import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoStore, TodoStoreProvider } from '../model';
import { MobXTodoList } from './MobXTodoList';

const renderMobXTodoList = (store = new TodoStore()) => {
	render(
		<TodoStoreProvider store={store}>
			<MobXTodoList />
		</TodoStoreProvider>,
	);

	return { store };
};

describe('MobXTodoList', () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it('adds todo via button click', async () => {
		const user = userEvent.setup();
		renderMobXTodoList();

		await user.type(screen.getByRole('textbox', { name: 'New todo title' }), 'Task-1');
		await user.click(screen.getByRole('button', { name: 'Add' }));

		expect(screen.getByText('Task-1')).toBeInTheDocument();
		expect(screen.getByText('1 item left')).toBeInTheDocument();
	});

	it('filters todos by tab click', async () => {
		const user = userEvent.setup();
		renderMobXTodoList();

		await user.type(screen.getByRole('textbox', { name: 'New todo title' }), 'Task-1');
		await user.click(screen.getByRole('button', { name: 'Add' }));
		await user.click(screen.getByRole('checkbox', { name: 'Toggle Task-1' }));

		await user.click(screen.getByRole('tab', { name: 'Active' }));
		expect(screen.queryByRole('checkbox', { name: 'Toggle Task-1' })).not.toBeInTheDocument();

		await user.click(screen.getByRole('tab', { name: 'Completed' }));
		expect(screen.getByRole('checkbox', { name: 'Toggle Task-1' })).toBeInTheDocument();
	});

	it('deletes todo', async () => {
		const user = userEvent.setup();
		renderMobXTodoList();

		await user.type(screen.getByRole('textbox', { name: 'New todo title' }), 'Task-1');
		await user.click(screen.getByRole('button', { name: 'Add' }));
		await user.click(screen.getByRole('button', { name: 'Delete Task-1' }));

		expect(screen.queryByText('Task-1')).not.toBeInTheDocument();
	});
});
