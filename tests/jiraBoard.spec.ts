import { test, expect } from '@playwright/test';

test.describe.serial('Jira Full-Stack E2E (API Routes + App Router + Auth)', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage so every test starts at the LoginScreen gate
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('1. signs in through the Auth Gate and loads initial issues from /api/issues', async ({ page }) => {
    await page.goto('/');

    // Verify Auth Gate blocks unauthenticated users
    await expect(page.getByText('Sign in to Sprint Board')).toBeVisible();

    // Sign in with demo credentials
    await page.getByLabel('Work Email').fill('priya@example.com');
    await page.getByLabel('Password').fill('Password123!');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify logged-in header and initial seeded issue loaded from GET /api/issues
    await expect(page.getByText('Logged in as Priyadarshini')).toBeVisible();
    await expect(page.getByText('Build Next.js + Tailwind UI')).toBeVisible();
  });

  test('2. creates a new issue via POST /api/issues and filters by category', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Add a new Cloud issue
    await page.getByPlaceholder('Enter issue title...').fill('Setup Kubernetes Cluster');
    await page.locator('select').selectOption('Cloud');
    await page.getByRole('button', { name: '+ Add Issue' }).click();

    // Verify it renders on the board
    await expect(page.getByText('Setup Kubernetes Cluster')).toBeVisible();

    // Filter by "DevOps" -> Cloud issue should disappear
    await page.getByRole('button', { name: 'DevOps' }).click();
    await expect(page.getByText('Setup Kubernetes Cluster')).toBeHidden();

    // Reset filter to "All Issues"
    await page.getByRole('button', { name: 'All Issues' }).click();
    await expect(page.getByText('Setup Kubernetes Cluster')).toBeVisible();
  });

  test('3. navigates to Backlog Table and dynamic /issues/[key] detail route', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Click "Backlog Table" in the shared layout navbar
    await page.getByRole('link', { name: 'Backlog Table' }).click();
    await expect(page).toHaveURL('/backlog');
    await expect(page.getByRole('heading', { name: 'Project Backlog' })).toBeVisible();

    // Click dynamic issue key link (e.g., JIRA-101)
    await page.getByRole('link', { name: 'JIRA-101' }).click();
    await expect(page).toHaveURL('/issues/JIRA-101');
    await expect(page.getByRole('heading', { name: 'Build Next.js + Tailwind UI' })).toBeVisible();

    // Navigate back to Sprint Board
    await page.getByRole('link', { name: '← Sprint Board' }).click();
    await expect(page).toHaveURL('/');
  });

  test('4. edits an issue in modal and drags it to Done via PATCH /api/issues/[id]', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Open EditTaskModal for "Deploy API to AWS"
    await page.getByText('Deploy API to AWS').click();
    await page.getByLabel('Title').fill('Deploy .NET API to AWS ECS');
    await page.getByRole('button', { name: 'Save Changes' }).click();

    await expect(page.getByText('Deploy .NET API to AWS ECS')).toBeVisible();

    // Drag and drop the updated card into the Done column
    const card = page.getByText('Deploy .NET API to AWS ECS');
    const doneColumn = page.locator('div').filter({ hasText: /^Done/ }).first();
    await card.dragTo(doneColumn);

    // Reload page to confirm PATCH /api/issues/[id] persisted the status on the server
    await page.reload();
    await expect(doneColumn.getByText('Deploy .NET API to AWS ECS')).toBeVisible();
  });

  test('5. verifies /api/issues REST endpoint directly via Playwright request context', async ({ request }) => {
    const response = await request.get('/api/issues');
    expect(response.ok()).toBeTruthy();

    const issues = await response.json();
    expect(Array.isArray(issues)).toBeTruthy();
    expect(issues.length).toBeGreaterThanOrEqual(3);
  });
});
