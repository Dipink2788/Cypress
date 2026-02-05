"use strict"

class HomePage{
    constructor(){}
    getName(){
        return cy.get("input[name*='name']:nth-child(1)")
    }
    getGender(){
        return cy.get("select")
    }
    getClickShop(){
        return cy.contains("Shop")
    }
    getSubmit()
    {
        return cy.get("input[value='Submit']")
    }

}
 export default HomePage;