import test  from "playwright/test";



test ('test',async({page})=>{



//await page.goto("https://qa-practice.netlify.app/double-click");


 const frame =page.frameLocator("testt");

 await frame.locator("").click();


await page.waitForTimeout(3000)




});