describe("UI Test 1",()=>{
    it("Visit example.com and check title",()=>{
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
        cy.get('.search-keyword').type('ca');
        cy.wait(2000); // wait for 2 seconds
        cy.get('.product:visible').should('have.length',4);
        cy.get('.products').find('.product').each((Element,index,List)=>{
            if(Element.find('h4.product-name').text().includes('Cashews')){
                Element.find('button').click();
        }})
        cy.get('.brand').then(($el => {
            cy.log($el.text())
        }));
})});