import { test, expect } from '@playwright/test'

test('landing page displays Chex heading and Go button', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Chex' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Go' })).toBeVisible()
})


