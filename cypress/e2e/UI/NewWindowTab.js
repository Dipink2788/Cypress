"use strict"

describe("Open a new window/tab",()=>{
    it("Open a new tab",()=>{
        cy.visit("https://rahulshettyacademy.com/AutomationPractice")
        cy.title().then((title)=>{
            expect(title).to.equal("Practice Page")
                })
                cy.get("#opentab").invoke("removeAttr","target").click()
        cy.origin("https://www.qaclickacademy.com/",()=>{
            cy.wait(4000)
            cy.url().then((url)=>{
            expect(url).to.equal("https://www.qaclickacademy.com/")
        })
        })
        
    })

    it("Open a new window",()=>{
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        cy.window().then((win)=>{
            cy.stub(win,'open').as("StubWindow")
        })
        cy.get("#openwindow").click()
        cy.get("@StubWindow").should((stub)=>{
            expect(stub.getCall(0).args[0]).to.equal("http://www.qaclickacademy.com/")
        })

    })

})