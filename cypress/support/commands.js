Cypress.Commands.add('user', (user) => {
  let random = Math.round((Math.random() * 1000))
  cy.log(random)
  cy.visit('/register');
  cy.get('input[name="first_name"]').type(user.firstName)
  cy.get(':nth-child(2) > .imail').type('keti' + random + '@gmail.com')
  cy.get('.ipir').type(user.personalNumber + random);
  cy.get(':nth-child(4) > .itel').type(user.phone + random);
  cy.get(':nth-child(5) > .ipass').type(user.password);
  cy.get('.reg-form-left > :nth-child(6) > .ipass').type(user.password);
  cy.get("label:nth-child(2) > svg:nth-child(1) > g:nth-child(1) > rect:nth-child(1)").click({ force: true })
  cy.get('.regsub').click();
});


Cypress.Commands.add('login', (loginData) => {
  cy.visit('/');
  cy.get('.menu-pop > .rprof').click();
  cy.get(':nth-child(5) > .imail').type(loginData.email);
  cy.get('.ipass').type(loginData.password);
  cy.get('.avtorization > .input-shablon > .form-button').click();
});


Cypress.Commands.add('registerUser2', (user) => {
  let random = Math.round(Math.random() * 1000);
  cy.visit('/register');
  cy.get('input[name="first_name"]').type(user.firstName);
  cy.get(':nth-child(2) > .imail').type(`keti${random}@gmail.com`);
  cy.get('.ipir').type(user.personalNumber + random);
  cy.get(':nth-child(4) > .itel').type(user.phone + random);
  cy.get(':nth-child(5) > .ipass').type(user.password);
  cy.get('.reg-form-left > :nth-child(6) > .ipass').type(user.password);
})


Cypress.Commands.add('addToCart', () => {
  cy.get('.pug > .seepro', { timeout: 10000 }).first().click();
  cy.get(':nth-child(1) > .price-cart > .product-cart > p').click();
  cy.get('.menu-pop > [href="https://testzootopia.loremipsum.ge/ka/cart"]')
    .invoke('text')
    .should((text) => {
      expect(parseInt(text.trim())).to.be.greaterThan(0);
    });
});


Cypress.Commands.add('clearCart', () => {
  cy.get('.clear > a').click();
  cy.get('.cart-item').should('have.length', 0)
  cy.contains('კალათა ცარიელია').should('be.visible')
});