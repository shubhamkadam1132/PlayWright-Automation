import test from "playwright/test";


test('test data',async({page})=> {


    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");



await page.locator("#login1").first().fill("shubham");

await page.keyboard.press('Control+A');
await page.keyboard.press('Control+C');

await page.locator("#password").click();

await page.waitForTimeout (3000)

await page.keyboard.press('Control+V');







await page.waitForTimeout (3000)


});
