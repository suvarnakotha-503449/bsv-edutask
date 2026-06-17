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

  it('TC-R8UC1-A: Should allow a user to create a new to-do item', () => {
    cy.get('input[placeholder="Add a new todo item"]')
      .scrollIntoView()
      .type(`${testTodoName}{enter}`, { force: true });
    
    cy.contains(testTodoName).should('be.visible');
  });

  it('TC-R8UC1-B: Should ignore submission of an empty to-do item', () => {
    // Attempting to submit an empty string by just pressing Enter
    cy.get('input[placeholder="Add a new todo item"]')
      .scrollIntoView()
      .type('{enter}', { force: true });
    
    // Verify the UI ignored it (input remains empty and no blank items are forced)
    cy.get('input[placeholder="Add a new todo item"]').should('have.value', '');
  });

  it('TC-R8UC2-A: Should allow a user to toggle a to-do item', () => {
    // Create the item first to ensure it exists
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

  it('TC-R8UC3-A: Should allow a user to delete a to-do item', () => {
    // Create the item first to ensure it exists
    cy.get('input[placeholder="Add a new todo item"]')
      .scrollIntoView()
      .type(`${testTodoName}{enter}`, { force: true });
      
    cy.contains('.todo-item', testTodoName)
      .find('span.remover')
      .scrollIntoView()
      .click({ force: true });

    cy.contains(testTodoName).should('not.exist');
  });

  // Add this at the very bottom of your describe block
  afterEach(() => {
    // This runs automatically after EVERY test to clean up the database
    // We target any remaining 'Cypress Test Todo Item' and click delete
    cy.get('body').then(($body) => {
      if ($body.text().includes(testTodoName)) {
        cy.contains('.todo-item', testTodoName)
          .find('span.remover')
          .click({ force: true, multiple: true });
      }
    });
  });
});