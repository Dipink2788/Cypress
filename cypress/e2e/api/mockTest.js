"use strict"

describe("Mock API test",()=>{
    let url = Cypress.env('dev').url
    it("Mock API response",()=>{
        cy.visit(url+"/angularAppdemo/")
        cy.intercept({method: "GET" ,url: "https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty"},
            {statusCode:200,
                body:[{
                    "book_name":"Mocking in Cypress",
                    "isbn":"2345",
                    "aisle":"227"
                }]
            }
        ).as('bookLibrary')
        cy.get("button[class*='btn btn-primary']").click()
})
    it("Modify API request",()=>{
         cy.visit(url+"/angularAppdemo/")
         cy.intercept("GET","https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty",(req)=>{
            req.url="https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=malhotra"
            req.continue((res)=>{
                expect(res.statusCode).to.equal(403)
            })
         })

         cy.get("button[class*='btn btn-primary']").click()
    })
})