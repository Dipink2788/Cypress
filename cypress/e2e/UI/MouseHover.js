"use strict"

describe("Mouse Hover actions",()=>{
    it("Mouse Hover to reveal hidden options",()=>{

cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
cy.get("#mousehover").invoke("show")
cy.contains("Top").click({force:true})
cy.url().then((url)=>{
    expect(url).to.include("#top")
})

    })
})  