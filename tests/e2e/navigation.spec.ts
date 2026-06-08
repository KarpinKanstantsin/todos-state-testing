import { test, expect } from "@playwright/test";

test(
    'navigates to jotai page',
    async ({ page }) => {
        await page.goto('/');
        await page.getByRole('link', { name: 'Jotai Todo' }).click();
        await expect(page.getByTestId('jotai-todo-page')).toBeVisible();
    },
)