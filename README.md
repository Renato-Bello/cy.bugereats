
# cy.bugereats — Testes E2E com Cypress

Automação E2E do fluxo de **Cadastro de Entregador** no site de demonstração **Buger Eats**.

- **Stack**: Cypress (JS), Page Objects, Custom Commands
- **URL alvo**: `https://buger-eats.vercel.app` (configurada em `cypress.config.js`)
- **Viewport**: 1920x1080
- **Upload de arquivo**: imagem da CNH via `fixtures/CNH2.jpg`
- **Padrão de projeto**: Page Object + Commands, com `.editorconfig` para padronização

---

## 🔧 Pré‑requisitos

- **Node.js** 18+ (recomendado)
- **npm** 8+ ou **yarn**
- **Git** (opcional, para versionamento)

Verifique as versões instaladas:

```bash
node -v
npm -v
yarn -v
```

---

## 📦 Instalação

Clone o repositório e instale as dependências:

```bash
# via npm
npm install

# ou via yarn
yarn
```

> O Cypress será baixado automaticamente na instalação das dependências.

---

## ▶️ Como executar

Abra o Test Runner (UI do Cypress):

```bash
# via npm
npx cypress open

# ou via yarn (se houver script "cypress:open")
yarn cypress:open
```

Execução **headless** (linha de comando):

```bash
# roda todos os testes em Electron (headless)
npx cypress run

# rodar uma spec específica
npx cypress run --spec "cypress/e2e/cadastro.cy.js"
```

> Dica: também é possível iniciar pelo atalho do Cypress no VS Code ou usando `npx cypress run --browser chrome` para headless em outro navegador.

---

## ⚙️ Configuração principal

Arquivo `cypress.config.js`:

```js
module.exports = {
  e2e: {
    setupNodeEvents(on, config) { },
    baseUrl: 'https://buger-eats.vercel.app',
    viewportWidth: 1920,
    viewportHeight: 1080,
  },
}
```

- **baseUrl** centraliza a URL do ambiente de testes.
- **viewport** padroniza a resolução para evitar variações de layout.

---

## 🗂️ Estrutura do projeto

```
cypress/
├─ e2e/
│  └─ cadastro.cy.js          # Cenários E2E do cadastro
├─ fixtures/
│  ├─ example.json
│  └─ CNH2.jpg                # Imagem usada no upload (CNH)
├─ support/
│  ├─ commands/
│  │  └─ cadastro.commands.js # Custom Commands usados pela spec
│  └─ pages/
│     └─ cadastro.page.js     # Page Object do cadastro
.editorconfig
.gitattributes
.gitignore
cypress.config.js
package.json
README.md
```

---

## 🧱 Page Objects & Commands

### `support/pages/cadastro.page.js`
Fornece seletores e pequenos métodos para elementos do formulário (ex.: `nome()`, `cpf()`, `email()`, `whatsapp()`, `rua()`, `cep()`, `clicarBuscarCep()`, `metodoEntrega()`, `anexarCnh()`, mensagens de erro/sucesso etc.).

### `support/commands/cadastro.commands.js`
Encapsula ações de alto nível para tornar a spec legível e reutilizável:

- `acessarTelaCadastro()` – navega para a home e entra no fluxo de cadastro
- `preencherDados(nomeCompleto, cpf, email, whatsapp)`
- `buscarCep(cep)` – digita o CEP e aciona **Buscar CEP**
- `validarEndereco(rua, bairro, cidadeUf)` – confere preenchimento automático
- `preencherDadosEndereco(numero, complemento)`
- `selecionarMetodoEntrega(categoria)` – *Moto*, *Bicicleta* ou *Van/Carro*
- `anexarCnh(fileName='CNH2.jpg')` – faz upload do arquivo pelo `fixtures/`
- `clicarEmCadastrar()` – submete o formulário
- **Validações de sucesso/erro**:
  - `validarCadastroSucesso(mensagem)`
  - `validarMsgNomeBranco(mensagem)`
  - `validarMsgCpfBrancoOuIncorreto(mensagem)`
  - `validarMsgEmailBrancoOuIncorreto(mensagem)`
  - `validarEmailIncorreto(esperado, seletor)` – usa `el.validationMessage`
  - `validarMsgCepBrancoOuIncorreto(mensagem)`
  - `validarMsgNumeroBranco(mensagem)`
  - `validarMsgMetodoBranco(mensagem)`
  - `validarMsgCnhBranco(mensagem)`

> O comando `anexarCnh` utiliza `cy.get('input[type="file"]').selectFile(filePath, { force: true })` e fallback para *dropzone* com `action: 'drag-drop'` quando necessário.

---

## ✅ Cenários cobertos (`cypress/e2e/cadastro.cy.js`)

### Fluxos positivos
- **Cadastro com método Moto realizado com sucesso**
- **Cadastro com método Bicicleta realizado com sucesso**
- **Cadastro com método Van/Carro realizado com sucesso**

Cada cenário:
1. Acessa a tela de cadastro
2. Preenche dados pessoais (ex.: `Renato Stabelino Dal Bello`, CPF, email, WhatsApp)
3. Busca o CEP (ex.: `05271280`) e valida endereço preenchido (`Rua Luís Pereira Rebouças`, `Jardim Santa Fé (Zona Oeste)`, `São Paulo/SP`)
4. Seleciona o método de entrega
5. **Anexa a CNH** (`fixtures/CNH2.jpg`)
6. Envia o formulário e **valida a mensagem de sucesso**  
   _Exemplo_: “Recebemos os seus dados. Fique de olho na sua caixa de email, pois em breve retornamos o contato.”

### Fluxos negativos (validações)
- Submissão com **campos obrigatórios em branco** (nome, CPF, email, número, método, CNH)
- **CPF inválido** (mensagem: _“Oops! CPF inválido”_)
- **Email inválido** (sem `@` – validação nativa via `validationMessage`)
- **CEP inválido** ou em branco (mensagem orientando a correção)
- **CNH não anexada** (mensagem pedindo o upload)

> As mensagens esperadas são validadas nos métodos `validarMsg*` dos **Commands**.

---

## 🖼️ Upload da CNH (fixtures)

- O arquivo `CNH2.jpg` já está em `cypress/fixtures/` e é consumido por `anexarCnh()`.
- Para usar outro arquivo, coloque-o também em `cypress/fixtures/` e chame
  `anexarCnh('NovoArquivo.jpg')` na sua spec.

---

## 🧪 Dicas para novos testes

- Reaproveite os **Commands** para manter as specs curtas e expressivas.
- Centralize seletores no **Page Object** para reduzir manutenção.
- Crie `data-testid` no HTML da aplicação real quando possível (evite seletores frágeis como `:nth-child`).

---

## 🧰 Scripts úteis (sugestões)

Adicione ao `package.json` (se desejar):

```json
{
  "scripts": {
    "cypress:open": "cypress open",
    "cypress:run": "cypress run",
    "test": "cypress run"
  }
}
```

---

## 📝 Convenções de código

- `.editorconfig` garante indentação por **2 espaços**, **UTF‑8**, `insert_final_newline = true` e `end_of_line = lf`.
- Mantenha nomes descritivos para Commands e métodos no Page Object.
- Prefira **inglês** para nomes técnicos e **português** para mensagens exibidas ao usuário.

---

## 🐛 Solução de problemas

- **Cypress não abre**: reinstale dependências (`rm -rf node_modules && npm install`), depois `npx cypress verify`.
- **Falha no upload**: confirme o caminho do arquivo (`cypress/fixtures/<arquivo>`). Use `force: true` no `selectFile`.
- **CEP não preenche**: valide a resposta da API de CEP (demora/quota) e considere `cy.intercept()` para mocks.
- **Seletores instáveis**: substitua encadeamentos longos por atributos estáveis (`data-testid`).

---

## 📚 Referências

- Documentação Cypress: https://docs.cypress.io/
- selectFile (upload): https://docs.cypress.io/api/commands/selectfile
- Best Practices: https://docs.cypress.io/guides/references/best-practices

---

## 👤 Autor

Projeto criado para estudos por **Renato** (QA). Melhorias e sugestões são bem-vindas!
