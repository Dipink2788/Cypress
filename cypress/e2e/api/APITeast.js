describe("Test1",()=>{

    it("API get",()=>{
        cy.request('https://jsonplaceholder.typicode.com/posts/1')
        .then((response)=>{
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id',1);
        })

   })

   it("API Post",()=>{
    cy.request("POST","https://216.10.245.166/Library/Addbook.php",{
        "name":"Modern",
            "isbn":"bgtrr",
            "aisle":"24d5",
            "author":"Modern book"

    }).then(response =>{
        expect(response.status).to.eq(200);
    })
   })

   it("Authorization using Bearer",()=>{
    cy.loginAPI().then(()=>{
     cy.visit("https://rahulshettyacademy.com/client",{
        onBeforeLoad:function(window){
            window.localStorage.setItem('token',Cypress.env('token'))
        }
     })
    })
})
});