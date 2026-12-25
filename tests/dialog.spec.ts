
import test from "playwright/test";


test('test', async ({ page, context }) => {

    await page.goto("https://www.letskodeit.com/practice");

    page.on('dialog', async dialog => {

        console.log(await dialog.type());
        console.log(await dialog.message());

await dialog.accept();

    })

await page.locator("#confirmbtn").click();


await page.waitForTimeout (3600)




});
