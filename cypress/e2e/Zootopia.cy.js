describe(' ახალი მომხმარებლის წარმატებული რეგისტრაცია', () => {
  beforeEach(() => {
    cy.fixture('user').as('userData');
  });
  it('წარმატებით უნდა დარეგისტრირდეს და გადამისამართდეს მთავარ გვერდზე', function () {
    cy.user(this.userData);
    cy.wait(3000);
    cy.get('.bg-transparent').click();
    cy.contains('პროფილი').should('be.visible');
    cy.contains('მთავარი').should('exist');
  });
});


describe('ავტორიზაცია', () => {
  beforeEach(() => {
    cy.fixture('loginUser').as('userData');
  });
  it('წარმატებით უნდა ავტორიზდეს და მივიღოთ შეტყობინება', function () {
    cy.login(this.userData);
    cy.contains('პროფილი').should('be.visible');
    cy.get('.menu-pop > .iprof > p').should("have.text", "პროფილი")
  });
});


describe('რეგისტრაცია წესებსა და პირობებზე დამატებით დათანხმების გარეშე', () => {
  beforeEach(function () {
    cy.fixture('user').as('userData');
  });
  it('არ უნდა შესრულდეს რეგისტრაცია და უნდა გამოჩნდეს წითელი ინდიკატორი', function () {
    cy.registerUser2(this.userData);
    cy.get('.regsub').click();
    cy.url().should('include', '/register');
    cy.get('#Group_15422').should('be.visible')
    cy.get("label:nth-child(2) > svg:nth-child(1) > g:nth-child(1) > rect:nth-child(1)")
      .should('be.visible')
  });
});


describe('კალათაში პროდუქტის დამატება', () => {
  beforeEach(() => {
    cy.fixture('loginUser').then((userData) => {
      cy.login(userData);
    });
  });
  it('მომხმარებელი წარმატებით ამატებს პროდუქტს კალათაში', () => {
    cy.addToCart([0]);
    cy.get('.menu-pop > [href="https://testzootopia.loremipsum.ge/ka/cart"]').click();
    cy.get('.cart-item').should('have.length', 1);
  });
});


describe('მომხმარებელი ასუფთავებს კალათას სრულად', () => {
  beforeEach(() => {
    cy.fixture('loginUser').then((userData) => {
      cy.login(userData);
    })
  })
  it('მომხმარებელი ასუფთავებს კალათას ყველა პროდუქტისგან', () => {
    cy.addToCart([0, 1])
    cy.get('.menu-pop > [href="https://testzootopia.loremipsum.ge/ka/cart"]').click()
    cy.clearCart()
  })
})