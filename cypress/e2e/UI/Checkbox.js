"use strict";

describe("checkboxes and static dropdowns", () => {
    beforeEach(() => {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    });

    it("checkboxes",()=>{
        cy.get("#checkBoxOption1").check().should("be.enabled").and("have.value","option1").then(()=>{
            cy.wait(4000);
        })
    });

    it("Multiple Checkboxes",()=>{
        cy.get("input[type='checkbox']").check(["option2","option3"]).then(()=>{
            cy.wait(4000);
        })
    })

    it("dropdown",()=>{
        cy.get("select").select("option3").should("have.value","option3").then(()=>{
            cy.wait(4000);
        })
    })

    it("dynamic dropdown",()=>{
        cy.get("#autocomplete").type("ind")
        cy.get(".ui-menu-item .ui-menu-item-wrapper").each(($el,index, List) =>{
            if($el.text()=='India'){
                $el.click();
            }
        })
        cy.get("input[id='autocomplete']").should('have.value',"India").then(()=>{
            cy.wait(4000);
        })
    })

    it("radio button",()=>{
        cy.get(".radioButton").each(($el)=>{
            if($el.text() =="Radio2"){
                $el.click();
            }
        })
    })

    it("Alerts",()=>{
        cy.get("#alertbtn").click().then(()=>{
            cy.wait(6000)
        });
        cy.on("window:alert",(str)=>{
            console.log(str);
            expect(str).to.equal("Hello , share this practice page and share your knowledge");
            cy.wait(40000);
        })

    })



})