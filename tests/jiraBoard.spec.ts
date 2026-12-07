import { test, expect } from '@playwright/test';

test.describe('Jira Sprint Board E2E', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test so every run starts clean
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('creates a new issue and filters by category', async ({ page }) => {
    await page.goto('/');

    // 1. Add a new Cloud issue
    await page.getByPlaceholder('Enter issue title...').fill('Setup Kubernetes Cluster');
    await page.locator('select').selectOption('Cloud');
    await page.getByRole('button', { name: '+ Add Issue' }).click();

    // Verify it appears on the board
    await expect(page.getByText('Setup Kubernetes Cluster')).toBeVisible();

    // 2. Filter by "DevOps" -> Cloud issue should be hidden
    await page.getByRole('button', { name: 'DevOps' }).click();
    await expect(page.getByText('Setup Kubernetes Cluster')).toBeHidden();

    // 3. Reset filter to "All Issues" -> Cloud issue reappears
    await page.getByRole('button', { name: 'All Issues' }).click();
    await expect(page.getByText('Setup Kubernetes Cluster')).toBeVisible();
  });

  test('opens edit modal and updates issue title and description', async ({ page }) => {
    await page.goto('/');

    // Click an existing card to open EditTaskModal
    await page.getByText('Deploy API to AWS').click();

    // Update title and description inside the modal
    const titleInput = page.locator('input[type="text"]').last();
    await titleInput.fill('Deploy .NET API to AWS ECS');
    await page.getByPlaceholder('Add acceptance criteria or notes...').fill('Use Fargate containers');
    await page.getByRole('button', { name: 'Save Changes' }).click();

    // Verify updated text appears on the card
    await expect(page.getByText('Deploy .NET API to AWS ECS')).toBeVisible();
    await expect(page.getByText('Use Fargate containers')).toBeVisible();
  });

  test('drags and drops a task from To Do to Done', async ({ page }) => {
    await page.goto('/');

    const card = page.getByText('Deploy API to AWS');
    const doneColumn = page.locator('div').filter({ hasText: /^Done/ }).first();

    // Perform HTML5 drag-and-drop
    await card.dragTo(doneColumn);

    // Reload page to verify Zustand localStorage persistence kept it in Done
    await page.reload();
    await expect(doneColumn.getByText('Deploy API to AWS')).toBeVisible();
  });
});
