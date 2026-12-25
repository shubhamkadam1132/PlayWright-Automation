import test from "playwright/test";


test('test data', async ({ page, context }) => {



     await page.goto('https://www.letskodeit.com/practice');

 const [child] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('#openwindow').click()
    ]);

    await child.waitForLoadState();

await page.getByText("INTERVIEW").first().click();



    console.log('Child window title:', await child.title());

    await child.close();

    await page.bringToFront();

});




             