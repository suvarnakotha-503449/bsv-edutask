describe('Requirement 8: to-do item management', () => {
  const testTodoName = "Cypress Test Todo Item";
  beforeEach(() => {
    // Visit app
    cy.visit('http://localhost:3000'); 
    
    // log in 
    cy.get('#email').clear().type('garapatiruthik@gmail.com');
    cy.get('input[type="submit"]').click();
    cy.get('.container-element a', { timeout: 10000 }).first().click(); 
    
    // wait
    cy.wait(1000);
  });

  it('R8UC1: Should allow a user to create a new to-do item', () => {
    cy.get('input[placeholder="Add a new todo item"]')
      .scrollIntoView()
      .type(`${testTodoName}{enter}`, { force: true });
    
    cy.contains(testTodoName).should('be.visible');
  });

  it('R8UC2: Should allow a user to toggle a to-do item', () => {
    cy.get('input[placeholder="Add a new todo item"]')
      .scrollIntoView()
      .type(`${testTodoName}{enter}`, { force: true });

    cy.contains('.todo-item', testTodoName)
      .find('span.checker')
      .scrollIntoView()
      .click({ force: true });

    cy.contains('.todo-item', testTodoName)
      .find('span.checker')
      .should('have.class', 'checked');
  });

  it('R8UC3: Should allow a user to delete a to-do item', () => {
    cy.get('input[placeholder="Add a new todo item"]')
      .scrollIntoView()
      .type(`${testTodoName}{enter}`, { force: true });
    cy.contains('.todo-item', testTodoName)
      .find('span.remover')
      .scrollIntoView()
      .click({ force: true });

    cy.contains(testTodoName).should('not.exist');
  });
});
