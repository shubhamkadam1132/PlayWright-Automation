import { test, expect } from '@playwright/test';




test( 'verify login',async({page})=>{

await page.goto('https://sauce-demo.myshopify.com/');

//await expect(page).toHaveTitle('Sauce Demo');

}



);