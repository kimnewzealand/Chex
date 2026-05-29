import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/checklist')
})

test('loads the readiness tool with day 1', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Daily Tips' })).toBeVisible()
  await expect(page.getByText('Day 1 of 30')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Mark complete' })).toBeVisible()
})

test('marks a tip complete and advances to day 2', async ({ page }) => {
  await page.getByRole('button', { name: 'Mark complete' }).click()
  await expect(page.getByText('✓ Done')).toBeVisible()
  await expect(page.getByText('Day 2 of 30')).toBeVisible({ timeout: 2000 })
})

test('navigates between days using prev and next', async ({ page }) => {
  await page.getByRole('button', { name: 'Next →' }).click()
  await expect(page.getByText('Day 2 of 30')).toBeVisible()
  await page.getByRole('button', { name: '← Prev' }).click()
  await expect(page.getByText('Day 1 of 30')).toBeVisible()
})

test('jumps to day 1 using the shortcut button', async ({ page }) => {
  await page.getByRole('button', { name: 'Next →' }).click()
  await page.getByRole('button', { name: 'Next →' }).click()
  await expect(page.getByText('Day 3 of 30')).toBeVisible()
  await page.getByRole('button', { name: '1', exact: true }).click()
  await expect(page.getByText('Day 1 of 30')).toBeVisible()
})
