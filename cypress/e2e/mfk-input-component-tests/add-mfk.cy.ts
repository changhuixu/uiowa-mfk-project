describe('Add MFK demo', () => {
  const mfk = '240-16-2933-00000-53330450-6218-000-00000-30-0000';

  function typeWithDelayedKeyup(fieldName: string, first: string, second: string) {
    const field = `.modal input[name="${fieldName}"]`;
    cy.get<HTMLInputElement>(field).focus().then(($input) => {
      const input = $input[0];
      input.dispatchEvent(new KeyboardEvent('keydown', { key: first, bubbles: true }));
      input.value = first;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new KeyboardEvent('keyup', { key: first, bubbles: true }));
      input.dispatchEvent(new KeyboardEvent('keydown', { key: second, bubbles: true }));
      input.value = first + second;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    // Let Angular render the previous output while the second key is still held.
    cy.wait(100);
    return cy.get(field).trigger('keyup', { key: second });
  }

  beforeEach(() => {
    cy.visit('#/add-mfk');
    cy.contains('button', 'Add an MFK').click();
  });

  it('keeps the MFK in sync while auto-advancing and using Tab', () => {
    typeWithDelayedKeyup('fund', '2', '4').type('0');
    cy.focused().should('have.attr', 'name', 'org');
    typeWithDelayedKeyup('org', '1', '6');
    cy.focused().should('have.attr', 'name', 'dept');
    cy.get('.modal input[name="org"]').focus().tab();
    cy.get('.modal input[name="org"]').should('have.value', '16');

    cy.focused().type('2933000005333045000000000300000');
    cy.get('.modal input[name="iact"]').should('have.value', '6218').should('have.attr', 'readonly');
    cy.contains('.modal button', 'Use this MFK').click();
    cy.get('#added-mfk').should('contain.text', mfk);
  });

  it('can save and reselect a demo favorite', () => {
    const data = new DataTransfer();
    data.setData('text/plain', mfk);
    cy.get('.modal input[name="fund"]').then(($input) => {
      $input[0].dispatchEvent(new ClipboardEvent('paste', {
        clipboardData: data,
        bubbles: true,
        cancelable: true,
      }));
    });
    cy.get('#alias').type('Example MFK');
    cy.on('window:alert', () => {});
    cy.contains('.modal button', 'Save this MFK as a favorite and use it').click();
    cy.get('#added-mfk').should('contain.text', mfk);

    cy.contains('button', 'Add an MFK').click();
    cy.get('#favorite-select option:selected').should('have.text', 'Select a favorite MFK');
    cy.get('#favorite-select').select(1);
    cy.get('.modal input[name="dept"]').should('have.value', '2933');
    cy.get('.modal input[name="org"]').should('have.value', '16');
    cy.get('.modal input[name="fund"]').should('have.value', '240').clear().type('241');
    cy.get('#alias').type('Temporary alias');
    cy.get('#favorite-select').select(1);
    cy.get('.modal input[name="fund"]').should('have.value', '240');
    cy.contains('.modal button', 'Use this MFK').should('be.visible');
    cy.get('.modal input[name="fund"]').clear().type('241');
    cy.get('#alias').should('have.value', '');
    cy.get('#favorite-select').select(1);
    cy.get('.modal input[name="fund"]').should('have.value', '240');
    cy.contains('.modal button', 'Use this MFK').click();
    cy.get('#added-mfk').should('contain.text', mfk);

    cy.contains('button', 'Add an MFK').click();
    cy.get('#favorite-select option:selected').should('have.text', 'Select a favorite MFK');
    cy.get('.modal input[name="fund"]').should('have.value', '');
  });
});
