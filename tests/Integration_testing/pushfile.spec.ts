
import { test, expect } from '@playwright/test';

test('vkkk', async ({ page }) => {

    await page.goto('https://seleniumbase.io/other/drag_and_drop');

    await page.waitForTimeout(3000);

});
