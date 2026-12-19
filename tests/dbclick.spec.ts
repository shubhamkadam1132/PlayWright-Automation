import { test, expect } from "playwright/test";





test('vkkk', async ({ page }) => {


    await page.goto("https://seleniumbase.io/other/drag_and_drop");


await page.locator('#div1').dragTo(

    page.locator('#div2'));

await page.waitForTimeout (3000)


}
);