import { test, expect } from '@playwright/test';

test.describe('Jira Sprint Board E2E with Auth', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage so every test starts logged out with default tasks
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('rejects invalid credentials and signs in with valid user', async ({ page }) => {
    await page.goto('/');

    // 1. Verify Auth Gate blocks board until logged in
    await expect(page.getByText('Sign in to Sprint Board')).toBeVisible();

    // 2. Test invalid password error message
    await page.getByLabel('Password').fill('WrongPassword');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByText(/Invalid email or password/i)).toBeVisible();

    // 3. Sign in with valid demo credentials
    await page.getByLabel('Work Email').fill('priya@example.com');
    await page.getByLabel('Password').fill('Password123!');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // 4. Verify board loads with logged-in user badge
    await expect(page.getByText('Logged in as Priyadarshini')).toBeVisible();
  });

  test('creates a new issue and filters by category after login', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // 1. Add a new Cloud issue
    await page.getByPlaceholder('Enter issue title...').fill('Setup Kubernetes Cluster');
    await page.locator('select').selectOption('Cloud');
    await page.getByRole('button', { name: '+ Add Issue' }).click();

    await expect(page.getByText('Setup Kubernetes Cluster')).toBeVisible();

    // 2. Filter by "DevOps" -> Cloud issue should be hidden
    await page.getByRole('button', { name: 'DevOps' }).click();
    await expect(page.getByText('Setup Kubernetes Cluster')).toBeHidden();

    // 3. Reset filter to "All Issues"
    await page.getByRole('button', { name: 'All Issues' }).click();
    await expect(page.getByText('Setup Kubernetes Cluster')).toBeVisible();
  });

  test('opens edit modal and updates issue title and description', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Click an existing card to open EditTaskModal
    await page.getByText('Deploy API to AWS').click();

    // Update title and description
    await page.getByLabel('Title').fill('Deploy .NET API to AWS ECS');
    await page.getByPlaceholder('Add acceptance criteria or notes...').fill('Use Fargate containers');
    await page.getByRole('button', { name: 'Save Changes' }).click();

    await expect(page.getByText('Deploy .NET API to AWS ECS')).toBeVisible();
    await expect(page.getByText('Use Fargate containers')).toBeVisible();
  });

  test('drags and drops a task from To Do to Done and persists across reload', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign In' }).click();

    const card = page.getByText('Deploy API to AWS');
    const doneColumn = page.locator('div').filter({ hasText: /^Done/ }).first();

    // Drag and drop card into Done column
    await card.dragTo(doneColumn);

    // Reload to verify Zustand persists both auth session and column state
    await page.reload();
    await expect(doneColumn.getByText('Deploy API to AWS')).toBeVisible();
  });
});
