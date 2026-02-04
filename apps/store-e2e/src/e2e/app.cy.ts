import { getGreeting } from '../support/app.po';

describe('store-e2e', () => {
  beforeEach(() => cy.visit('/'));

  it('should display existing app', () => {
    // Function helper example, see `../support/app.po.ts` file
    getGreeting().should('exist');
  });
});
