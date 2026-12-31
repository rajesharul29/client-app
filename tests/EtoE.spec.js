const {test,expect}=require("@playwright/test");
const{LoginPage}=require("../pages/LoginPage");
const{DaashboardPage}=require("../pages/DaashboardPage");

test.only("etoe",async({browser})=>
{
    const context=await browser.newContext()
    const page=await context.newPage()
    const email = "tarzen@gmail.com";
    const password = "1234@Asdf";
    const loginPage=new LoginPage(page);
    const daashboardPage =new DaashboardPage(page)
    await loginPage.landOnLoginPage()
    await loginPage.loginWithValidCredential(email,password)
    await daashboardPage.addProductToCart()
    await daashboardPage.clickAddToCart()
    await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/cart")

})