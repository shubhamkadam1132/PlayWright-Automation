import test, { expect } from "playwright/test";


test('verify login locator', async ({ page,context}) => {

//await page.goto("https://sauce-demo.myshopify.com/");
    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");


    //await page.goto("https://www.letskodeit.com/practice");




    // await page.locator("#user-name").fill("Admin");
    // await page.locator("#password").fill("pass");

    // // await page.getByText("Login").click;
    // await page.getByRole('textbox',{name: "username"}).fill("test");
    // await page.getByRole('textbox',{name: "Password"}).fill("test2");



//     //await page.getByAltText("course image").click;
//  await page.locator("//input[@placeholder='Username']").fill("test data");



   // await page.goto("https://www.letskodeit.com/practice");

//await page.locator('.inputs').first().fill("test");

//await page.locator("button:has-text('open window')").click;


 //await page.locator(" //input [@id='login1' and @name='login']").fill("test");

// await page.locator("//input [@class='email-input' or @id='login1']").fill("test data ")
// await page.locator("(//input [@type='text' or @name='passwd'])[2]").fill("password  ")

// await page.locator("//button [@class='signin-btn']").click



 
  await page.locator('#login1').click();
  await page.locator('#login1').fill('test');
  await page.locator('#password').click();
  await page.locator('#password').fill('test');
  await page.locator('#toggle-password').click();
  await page.getByRole('button', { name: 'Log In' }).click();
});





