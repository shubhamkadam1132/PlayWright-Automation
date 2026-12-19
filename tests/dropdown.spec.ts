import test  from "playwright/test";



test ('test',async({page})=>{


//await page.goto("https://www.letskodeit.com/practice");
await page.goto("https://qa-practice.netlify.app/double-click");



// const data= await page.locator('#carselect').selectOption('Honda');
//const data= await page.locator('#carselect').selectOption({index:1});
const data= await page.locator('#double-click-btn').dblclick();


await page.waitForTimeout(3000)



});


