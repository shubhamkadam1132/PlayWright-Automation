import { test } from '@playwright/test';
import * as fs from 'node:fs';

test('screenshot', async ({ page }) => {

    await page.goto('https://www.letskodeit.com/practice');

    // Create folder if it does not exist
    fs.mkdirSync('tests/screenshotfile', { recursive: true });

    // Locate element
    const data = page.locator('#opentab');

    // Generate unique screenshot
    await data.screenshot({
        path: `tests/screenshotfile/test-${Date.now()}.png`
    });

});
