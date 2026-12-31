const {test,expect} = require('@playwright/test');
const{LoginPage}=require('../pages/LoginPage');

test('login_with_valid_credentials',async ({browser})=>
    {
        const context =await browser.newContext();
        const page = await context.newPage();
        const email = "tarzen@gmail.com";
        const password = "1234@Asdf";
        const loginPage = new LoginPage(page)
        await loginPage.landOnLoginPage()
        await loginPage.loginWithValidCredential(email,password)
        await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/dash")


    }) 
    