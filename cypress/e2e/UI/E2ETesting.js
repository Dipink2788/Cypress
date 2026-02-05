"use strict"
import HomePage from "../PageFactory/HomePage";
describe("E2E testing",()=>{

    let data
    let env = Cypress.env('dev').url
    before(function(){
        cy.fixture("example").then(function(data){
            this.data = data
            cy.log(this.data.name)
        })
    })


    
    it("Create accoutn and select product",function(){
        Cypress.config('defaultCommandTimeout', 8000);// Incase if you want anything different than the default timeout
        const homePage = new HomePage()
        cy.visit(env+"/angularpractice/")
        cy.log(this.data.name)
        homePage.getName().type(this.data.name)
        homePage.getGender().select(this.data.Gender)
        homePage.getSubmit().click()
        homePage.getClickShop().click()
        cy.pause() // to verify the page
        this.data.products.forEach(($product)=>{
            cy.selectProduct($product)
        })

    })
})  