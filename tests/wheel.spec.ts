import test from "playwright/test";



test ('test data',async({page})=>{

await page.goto("https://qa-practice.netlify.app/double-click");


for ( const f of await page.frames()){

console.log(f.url());

}


});