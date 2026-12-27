import { test as base, expect } from '@playwright/test';

const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors: Error[] = [];
    page.on('pageerror', (error) => errors.push(error));
    await page.route((url) => url.origin !== baseURL, (route) => route.abort());
    await page.goto('/playground/');
    await use(page);
    expect(errors).toEqual([]);
  },
});

test('drags a block from the palette into a column', async ({ page }) => {
  const dividers = page.locator('pigeon-canvas pigeon-divider-block');
  await expect(dividers).toHaveCount(1);

  await page.getByRole('button', { name: 'Add block: Divider' }).dragTo(page.locator('pigeon-canvas pigeon-image-block'));
  await expect(page.locator('pigeon-column').first().locator('pigeon-divider-block')).toHaveCount(1);
  await expect(dividers).toHaveCount(2);
});

test('reorders rows by dragging the handle', async ({ page }) => {
  const rows = page.locator('pigeon-canvas pigeon-row');
  await rows.nth(2).hover();
  await rows.nth(2).locator('.drag-handle').dragTo(rows.first(), { targetPosition: { x: 200, y: 5 } });
  await expect(rows.first().locator('pigeon-button-block')).toBeVisible();
  await expect(rows).toHaveCount(5);
});

test('edits text in place', async ({ page }) => {
  const text = page.locator('pigeon-canvas pigeon-text-block').first();
  await text.dblclick();
  await expect(text.locator('[contenteditable="true"]')).toBeFocused();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.type('Typed in the browser');
  await page.keyboard.press('Escape');
  await expect(text.locator('[contenteditable="true"]')).toHaveCount(0);
  await expect(text).toHaveText('Typed in the browser');
});

test('Delete removes the selected block and undo restores it', async ({ page }) => {
  const button = page.locator('pigeon-canvas pigeon-button-block');
  await button.click();
  await page.keyboard.press('Delete');
  await expect(button).toHaveCount(0);
  await page.keyboard.press('ControlOrMeta+z');
  await expect(button).toHaveCount(1);
});

for (const { opener, popup } of [
  { opener: 'Templates', popup: 'pigeon-template-picker[open]' },
  { opener: 'History', popup: 'pigeon-version-history' },
  { opener: 'Preview', popup: 'pigeon-preview[open]' },
  { opener: 'Upload Image', popup: 'pigeon-asset-manager[open]' },
]) {
  test(`${opener} blocks the Delete shortcut and reopens after a cancel`, async ({ page }) => {
    const image = page.locator('pigeon-canvas pigeon-image-block');
    const close = page.locator(popup).locator('.close-btn').first();
    await image.click();
    for (let i = 0; i < 2; i++) {
      await page.locator('pigeon-editor').getByRole('button', { name: opener, exact: true }).click();
      await expect(close).toBeVisible();
      await page.keyboard.press('Delete');
      await close.click();
      await expect(page.locator(popup)).toHaveCount(0);
      await expect(image).toHaveCount(1);
    }
    await page.keyboard.press('Delete');
    await expect(image).toHaveCount(0);
  });
}

test('picks an image from the library', async ({ page }) => {
  await page.locator('pigeon-canvas pigeon-image-block').click();
  await page.getByRole('button', { name: 'Upload Image' }).click();
  await page.getByRole('button', { name: 'Monochrome logo' }).click();
  await expect(page.locator('pigeon-canvas pigeon-image-block img')).toHaveAttribute('src', /Logo\+Mono/);
});

test('restores an earlier version from History', async ({ page }) => {
  const button = page.locator('pigeon-canvas pigeon-button-block');
  await page.locator('#btn-save').click();
  await button.click();
  await page.keyboard.press('Delete');
  await expect(button).toHaveCount(0);

  await page.locator('pigeon-toolbar').getByRole('button', { name: 'History' }).click();
  const versions = page.locator('pigeon-version-history li');
  await expect(versions).toHaveCount(2);
  await versions.nth(1).getByRole('button', { name: 'Restore' }).click();
  await expect(button).toHaveCount(1);
});

test('previews the rendered email', async ({ page }) => {
  await page.locator('pigeon-toolbar').getByRole('button', { name: 'Preview', exact: true }).click();
  const preview = page.getByRole('dialog', { name: 'Preview' });
  await expect(preview.frameLocator('iframe').getByRole('heading', { name: 'Welcome aboard!' })).toBeVisible();
  await preview.getByRole('button', { name: 'Mobile preview' }).click();
  await expect(preview.locator('iframe')).toHaveCSS('width', '375px');
});

test.describe(() => {
  // Playwright's default forces a light scheme on every frame, which hides what the preview inherits.
  test.use({ colorScheme: null });

  test('previews the email in light colours in the dark theme', async ({ page }) => {
    await page.locator('#theme-select').selectOption('dark');
    await page.locator('pigeon-toolbar').getByRole('button', { name: 'Preview', exact: true }).click();
    const email = page.locator('pigeon-preview').frameLocator('iframe');
    await expect(email.getByRole('heading', { name: 'Welcome aboard!' })).toBeVisible();
    await expect(email.locator('body')).toHaveCSS('color', 'rgb(0, 0, 0)');
  });
});

test('exports HTML from the toolbar', async ({ page }) => {
  await page.locator('pigeon-toolbar').getByRole('button', { name: 'Export' }).click();
  await page.getByRole('menuitem', { name: 'Export HTML' }).click();
  await expect(page.locator('#modal-content')).toContainText(/<!doctype html>[\s\S]*Get Started/i);
});

test('imports MJML', async ({ page }) => {
  await page.getByRole('button', { name: 'Import MJML' }).click();
  await page.locator('#import-mjml-textarea').fill(
    '<mjml><mj-body><mj-section><mj-column><mj-text>Imported text</mj-text></mj-column></mj-section></mj-body></mjml>',
  );
  await page.getByRole('button', { name: 'Import', exact: true }).click();
  await expect(page.locator('pigeon-canvas pigeon-text-block')).toHaveText(['Imported text']);
});

test('shows each template as a preview and drops them on close', async ({ page }) => {
  await page.locator('pigeon-toolbar').getByRole('button', { name: 'Templates' }).click();
  const picker = page.locator('pigeon-template-picker');
  await expect(picker.locator('.template-card').first().locator('pigeon-row').first()).toBeVisible();
  await picker.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(picker.locator('pigeon-row')).toHaveCount(0);
});

test('opens Templates in fullscreen', async ({ page }) => {
  const editor = page.locator('pigeon-editor');
  await page.getByRole('button', { name: 'Enter fullscreen' }).click();
  await expect.poll(() => editor.boundingBox()).toEqual({ x: 0, y: 0, width: 1400, height: 900 });
  await page.locator('pigeon-toolbar').getByRole('button', { name: 'Templates' }).click();
  await page.locator('pigeon-template-picker .close-btn').click();
  await page.getByRole('button', { name: 'Exit fullscreen' }).click();
  await expect(editor).not.toHaveAttribute('fullscreen');
});

test('keeps email text readable in the dark theme', async ({ page }) => {
  await page.locator('#theme-select').selectOption('dark');
  await expect(page.getByRole('heading', { name: 'Welcome aboard!' })).toHaveCSS('color', 'rgb(0, 0, 0)');
});

test('New starts an empty email that undo reverses', async ({ page }) => {
  const rows = page.locator('pigeon-canvas pigeon-row');
  await page.getByRole('button', { name: 'New', exact: true }).click();
  await expect(rows).toHaveCount(0);
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(rows).toHaveCount(5);
});
