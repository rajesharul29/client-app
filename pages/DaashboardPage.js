class DaashboardPage
{
    constructor(page)
    {
        this.page=page;
        this.productCards=page.locator(".card-body")
        this.cart = page.getByRole("button",{name:"     Cart ",exact:true})
    }

    addProductToCart=async ()=>
    {
        await this.productCards.filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:'Add to Cart'}).click()

    }
    clickAddToCart=async()=>
    {
        await this.cart.click()

    }

}
module.exports={ DaashboardPage };