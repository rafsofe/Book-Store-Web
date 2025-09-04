/// <reference types="cypress" />

class AlertsFrameWindowsPage {

  // Navegação
  abrirSite() {
    cy.visit('https://demoqa.com/')
  }

  clicarMenuAlertsFrameWindows() {
    cy.get('.category-cards > :nth-child(3)')
      .should('be.visible')
      .contains('Alerts, Frame & Windows')
      .click()
  }

  clicarSubmenuBrowserWindows() {
    cy.get(':nth-child(3) > .element-list > .menu-list > #item-0 > .text')
      .should('be.visible')
      .contains('Browser Windows')
      .click()
  }

  validarBotaoNewWindow() {
    cy.get('#windowButton')
      .should('be.visible')
      .and('contain.text', 'New Window')
      .and('have.class', 'btn btn-primary')
  }
}

export default AlertsFrameWindowsPage
