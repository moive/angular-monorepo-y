import { getGreeting } from '../support/app.po';

describe('landing-e2e', () => {
  beforeEach(() => cy.visit('/'));

  it('should display existing app', () => {
    getGreeting().should('exist');
  });
});
