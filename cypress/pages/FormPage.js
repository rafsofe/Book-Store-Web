/// <reference types="cypress" />

class FormPage {
  // Navegação
  abrirSite() {
    cy.visit('https://demoqa.com/')
  }

  clicarMenuForms() {
    cy.contains('h5', 'Forms').should('be.visible').click()
  }

  clicarSubmenuPracticeForm() {
    cy.contains('span.text', 'Practice Form').should('be.visible').click()
  }

  validarTitulo() {
    cy.get('h1.text-center')
      .should('be.visible')
      .and('have.text', 'Practice Form')
  }

  // Campos do formulário
  preencherFirstName(nome) {
    cy.get('input[placeholder="First Name"]').should('be.visible').type(nome)
  }

  preencherLastName(sobrenome) {
    cy.get('input[placeholder="Last Name"]').should('be.visible').type(sobrenome)
  }

  preencherEmail(email) {
    cy.get('input[placeholder="name@example.com"]').should('be.visible').type(email)
  }

  selecionarGenero(genero) {
    cy.contains('label', genero).should('be.visible').click()
  }

  preencherMobile(numero) {
    cy.get('#userNumber').should('be.visible').type(numero)
  }

  selecionarDataNascimento(dia, mes, ano) {
    cy.get('#dateOfBirthInput').click()
    cy.get('.react-datepicker__year-select').select(ano)
    cy.get('.react-datepicker__month-select').select(mes)
    cy.get(`.react-datepicker__day--0${dia}`)
      .not('.react-datepicker__day--outside-month')
      .click()
  }

  preencherAssuntos(assunto) {
    cy.get('.subjects-auto-complete__value-container')
      .should('be.visible')
      .click()
      .type(`${assunto}{enter}`)
  }

  selecionarHobbies(hobby) {
    cy.contains('label', hobby).should('be.visible').click()
  }

  uploadArquivo(nomeArquivo) {
    cy.get('#uploadPicture').should('exist').attachFile(nomeArquivo)
  }

  preencherEndereco(endereco) {
    cy.get('#currentAddress').should('be.visible').type(endereco)
  }

  selecionarEstado(estado) {
    cy.get('#state .css-yk16xz-control').click()
    cy.get('#react-select-3-option-0').should('be.visible').click()
  }

  selecionarCidade(cidade) {
    cy.get('#city .css-yk16xz-control').click()
    cy.get('#react-select-4-option-0').should('be.visible').click()
  }

  submeterFormulario() {
    cy.get('#submit').should('be.visible').click()
  }

  validarModal() {
    cy.get('#example-modal-sizes-title-lg')
      .should('be.visible')
      .and('have.text', 'Thanks for submitting the form')
  }

  fecharModal() {
    cy.get('#closeLargeModal').should('be.visible').click()
  }
}

export default FormPage
