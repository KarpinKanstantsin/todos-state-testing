import { test, expect } from '@playwright/test';

test.describe('Zustand todo', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/zustand');
		await page.evaluate(() => localStorage.removeItem('todos:zustand'));
		await page.reload();
	});

	test('full flow: add, complete, filter, delete', async ({ page }) => {
		const input = page.getByRole('textbox', { name: 'New todo title' });

		await input.fill('Task-1');
		await page.getByRole('button', { name: 'Add' }).click();

		await expect(page.getByText('Task-1')).toBeVisible();
		await expect(page.getByText('1 item left')).toBeVisible();

		await page.getByRole('checkbox', { name: 'Toggle Task-1' }).click();
		await expect(page.getByText('0 items left')).toBeVisible();

		await page.getByRole('tab', { name: 'Completed' }).click();
		await expect(page.getByText('Task-1')).toBeVisible();

		await page.getByRole('button', { name: 'Clear completed' }).click();
		await expect(page.getByText('Task-1')).not.toBeVisible();
	});

	test('persists todos after reload', async ({ page }) => {
		await page.getByRole('textbox', { name: 'New todo title' }).fill('Task-1');
		await page.getByRole('button', { name: 'Add' }).click();

		await expect(page.getByText('Task-1')).toBeVisible();

		await page.reload();

		await expect(page.getByTestId('zustand-todo-page')).toBeVisible();
		await expect(page.getByText('Task-1')).toBeVisible();
	});
});
