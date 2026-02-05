"use strict"
import "cypress-iframe"

describe("Iframe",()=>{
    it("Iframe validation",()=>{
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        cy.frameLoaded("#courses-iframe")
        cy.iframe().find("a[href*='mentorship']").eq(0).click()
        cy.wait(2000)


    })
})