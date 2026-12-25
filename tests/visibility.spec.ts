import {test,expect} from "playwright/test";


test('rada',async({page})=>{

   await page.goto("https://www.letskodeit.com/practice");


// const textBox = page.locator("#enabled-example-input");
// const enble = page.locator("#enabled-button");
// const diseble  = page.locator("#disabled-button");

// console.log(textBox.isDisabled());

// await enble.click();

// console.log(enble.isDisabled());







    await page.getByPlaceholder('Hide/Show Example').waitFor({state :'visible'});


    await page.waitForSelector ("#openwindow");

    




    
   




});