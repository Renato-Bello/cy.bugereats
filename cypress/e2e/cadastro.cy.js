describe('cadastro', () => {
  beforeEach(() => {
    cy.acessarTelaCadastro()
  })

  it("cadastro com metodo moto realizado com sucesso", () => {
    cy.preencherDados("Renato Stabelno Dal Bello", "44670089854", "rs-bello@hotmail.com", "11988353046")
    cy.buscarCep("05271200")
    cy.validarEndereco("Rua Luís Pereira Rebouças", "Jardim Santa Fé (Zona Oeste)", "São Paulo/SP")
    cy.preencherDadosEndereco("703", "nao tem")
    cy.selecionarMetodoEntrega("Moto")
    cy.anexarCnh()
    cy.clicarEmCadastrar()
    cy.validarCadastroSucesso("Recebemos os seus dados. Fique de olho na sua caixa de email, pois e em breve retornamos o contato.")
  })

  it("cadastro com metodo bicicleta realizado com sucesso", () => {
    cy.preencherDados("Renato Stabelno Dal Bello", "44670089854", "rs-bello@hotmail.com", "11988353046")
    cy.buscarCep("05271200")
    cy.validarEndereco("Rua Luís Pereira Rebouças", "Jardim Santa Fé (Zona Oeste)", "São Paulo/SP")
    cy.preencherDadosEndereco("703", "nao tem")
    cy.selecionarMetodoEntrega("Bicicleta")
    cy.anexarCnh()
    cy.clicarEmCadastrar()
    cy.validarCadastroSucesso("Recebemos os seus dados. Fique de olho na sua caixa de email, pois e em breve retornamos o contato.")
  })

  it("cadastro com metodo moto realizado com sucesso", () => {
    cy.preencherDados("Renato Stabelno Dal Bello", "44670089854", "rs-bello@hotmail.com", "11988353046")
    cy.buscarCep("05271200")
    cy.validarEndereco("Rua Luís Pereira Rebouças", "Jardim Santa Fé (Zona Oeste)", "São Paulo/SP")
    cy.preencherDadosEndereco("703", "nao tem")
    cy.selecionarMetodoEntrega("Van/Carro")
    cy.anexarCnh()
    cy.clicarEmCadastrar()
    cy.validarCadastroSucesso("Recebemos os seus dados. Fique de olho na sua caixa de email, pois e em breve retornamos o contato.")
  })

  it("cadastro não realizado quando todos os dados obrigatórios estiverem em branco", () => {
    cy.clicarEmCadastrar()
    cy.validarMsgNomeBranco("É necessário informar o nome")
    cy.validarMsgCpfBrancoOuIncorreto("É necessário informar o CPF")
    cy.validarMsgEmailBrancoOuIncorreto("É necessário informar o email")
    cy.validarMsgCepBrancoOuIncorreto("É necessário informar o CEP")
    cy.validarMsgNumeroBranco("É necessário informar o número do endereço")
    cy.validarMsgMetodoBranco("Selecione o método de entrega")
    cy.validarMsgCnhBranco("Adicione uma foto da sua CNH")
  })

  it("cadastro não realizado quando CPF estiver em branco ou inválido", () => {
    cy.preencherDados("Renato Stabelno Dal Bello", "44670089", "rs-bello@hotmail.com", "11988353046")
    cy.clicarEmCadastrar()
    cy.validarMsgCpfBrancoOuIncorreto("Oops! CPF inválido")

  })

  it("cadastro não realizado quando email estiver inválido", () => {
    cy.preencherDados("Renato Stabelno Dal Bello", "44670089854", "rs-bellohotmail.com", "11988353046")
    cy.clicarEmCadastrar()
    cy.validarEmailIncorreto('Inclua um "@"')
    cy.preencherDados("Renato Stabelno Dal Bello", "44670089854", "rs-bello@hotmailcom", "11988353046")
    cy.clicarEmCadastrar()
    cy.validarMsgEmailBrancoOuIncorreto("Oops! Email com formato inválido.")

  })

  it("cadastro não realizado quando CEP estiver em branco ou inválido", () => {
    cy.preencherDados("Renato Stabelno Dal Bello", "44670089854", "rs-bello@hotmail.com", "11988353046")
    cy.buscarCep("052712")
    cy.validarMsgCepBrancoOuIncorreto("Informe um CEP válido")
    cy.clicarEmCadastrar()

  })

  it("cadastro não realizado quando CNH não for importada", () => {
    cy.preencherDados("Renato Stabelno Dal Bello", "44670089854", "rs-bello@hotmail.com", "11988353046")
    cy.buscarCep("05271200")
    cy.validarEndereco("Rua Luís Pereira Rebouças", "Jardim Santa Fé (Zona Oeste)", "São Paulo/SP")
    cy.preencherDadosEndereco("703", "nao tem")
    cy.selecionarMetodoEntrega("Moto")
    cy.clicarEmCadastrar()
    cy.validarMsgCnhBranco("Adicione uma foto da sua CNH")
  })
})