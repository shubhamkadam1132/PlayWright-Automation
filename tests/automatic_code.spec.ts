import test from "playwright/test";

test('login' ,async({page}) =>{


    
    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");


    await page.mouse.wheel(0,500);



    const scroll =  page.getByText('Disclaimer');

    await scroll.scrollIntoViewIfNeeded();






});


