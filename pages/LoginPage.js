class LoginPage
{
    constructor(page)
    {
        this.page=page
        this.userEmail = page.getByPlaceholder('email@example.com');
        this.userPassword = page.getByPlaceholder('enter your passsword');
        this.submitButton = page.getByRole("button",{name:'login'});
    }

    loginWithValidCredential = async (userEmail,userPassword)=>
    {
        await this.userEmail.fill(userEmail);
        await this.userPassword.fill(userPassword);
        await this.submitButton.click();
    }
    landOnLoginPage=async()=>
    {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }
}
module.exports={ LoginPage };