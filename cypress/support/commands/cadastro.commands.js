const { cadastroPage } = require("../pages/cadastro.page")


Cypress.Commands.add('acessarTelaCadastro', () => {
  cy.visit('/')
  cy.url().should('include', '/')
  cadastroPage.entrarPageCadastro().click()
})

Cypress.Commands.add('preencherDados', (nomeCompleto, cpf, email, whatsapp) => {
    cadastroPage.nome().clear().type(nomeCompleto)
    cadastroPage.cpf().clear().type(cpf)
    cadastroPage.email().clear().type(email)
    cadastroPage.whatsapp().clear().type(whatsapp)

})

Cypress.Commands.add('buscarCep', (cep) => {
    cadastroPage.cep().type(cep)
    cadastroPage.clicarBuscarCep().click()

})

Cypress.Commands.add('validarEndereco', (rua, bairro, cidadeUf) => {
    cadastroPage.rua().should('have.value', rua)
    cadastroPage.bairro().should('have.value', bairro)
    cadastroPage.cidadeUf().should('have.value', cidadeUf)
})

Cypress.Commands.add('preencherDadosEndereco', (numeroEndereco, complemento) => {
    cadastroPage.numeroEndereco().type(numeroEndereco)
    cadastroPage.complemento().type(complemento)


})

Cypress.Commands.add('selecionarMetodoEntrega', (categoria) => {
    cadastroPage.metodoEntrega()
        .find('label, li, span, p, div, button, a')
        .contains(new RegExp(`^${categoria}$`, 'i'))
        .click({ force: true })
})


Cypress.Commands.add('anexarCnh', (fileName = 'CNH2.jpg') => {
    const filePath = `cypress/fixtures/${fileName}`;


    cy.get('form', { timeout: 10000 }).within(() => {

        cadastroPage.anexarCnh().then($inputs => {
            if ($inputs.length) {
                cy.wrap($inputs[0]).selectFile(filePath, { force: true });
            } else {

                cy.get('.dropzone', { timeout: 10000 })
                    .should('be.visible')
                    .selectFile(filePath, { action: 'drag-drop', force: true });
            }
        });
    });
});

Cypress.Commands.add('clicarEmCadastrar', (rua, bairro, cidadeUf) => {
    cadastroPage.clicarCadastro().click()
})

Cypress.Commands.add('validarCadastroSucesso', (msgCadastroSucesso) => {
    cadastroPage.msgCadastroSucesso()
        .should('be.visible')
        .and('contain.text', msgCadastroSucesso)

})

Cypress.Commands.add('validarMsgNomeBranco', (msgErroEsperada) => {
    cadastroPage.msgErroNome()
        .should('be.visible')
        .and('have.text', msgErroEsperada)

})

Cypress.Commands.add('validarMsgCpfBrancoOuIncorreto', (msgErroEsperada) => {
    cadastroPage.MsgErroCpf()
        .should('be.visible')
        .and('have.text', msgErroEsperada)

})


Cypress.Commands.add('validarMsgEmailBrancoOuIncorreto', (msgErroEsperada) => {
    cadastroPage.MsgErroEmail()
        .should('be.visible')
        .and('have.text', msgErroEsperada)

})

Cypress.Commands.add('validarEmailIncorreto', (esperado, seletor = 'input[type="email"], input[name="email"]') => {
  cy.get(seletor).then(($el) => {
    const el = $el[0];

    
    el.reportValidity();           
    expect(el.checkValidity()).to.be.false; 

    const msg = el.validationMessage;

  
    if (esperado instanceof RegExp) {
      expect(msg).to.match(esperado);
    } else {
      expect(msg).to.include(esperado); 
    }
  });
});

Cypress.Commands.add('validarMsgCepBrancoOuIncorreto', (msgErroEsperada) => {
    cadastroPage.MsgErroCep()
        .should('be.visible')
        .and('have.text', msgErroEsperada)

})

Cypress.Commands.add('validarMsgNumeroBranco', (msgErroEsperada) => {
    cadastroPage.MsgErroNumeroEndereco()
        .should('be.visible')
        .and('have.text', msgErroEsperada)

})

Cypress.Commands.add('validarMsgMetodoBranco', (msgErroEsperada) => {
    cadastroPage.msgErroMetodoEntrega()
        .should('be.visible')
        .and('have.text', msgErroEsperada)

})

Cypress.Commands.add('validarMsgCnhBranco', (msgErroEsperada) => {
    cadastroPage.msgErroCnh()
        .should('be.visible')
        .and('have.text', msgErroEsperada)

})