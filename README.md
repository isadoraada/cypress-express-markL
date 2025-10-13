# Mark L: Automação E2E com Cypress

![Mark L Application](images/app.png)

## 📚 Sobre o Projeto

Os testes desse projeto foram desenvolvidos durante o curso "Cypress eXpress". Este repositório contém testes automatizados de ponta a ponta (E2E) para o sistema Mark L - um gerenciador de tarefas. Os testes foram desenvolvidos usando Cypress com integração do Allure Report para geração de relatórios detalhados.

## 🛠️ Tecnologias Utilizadas

• **JavaScript** – Linguagem principal  
• **Cypress** – Framework de testes E2E  
• **Allure Report** – Geração de relatórios avançados  

## 🎯 Funcionalidades Testadas:

- ✅ Cadastro de novas tarefas
- ✅ Validação de campos obrigatórios
- ✅ Prevenção de tarefas duplicadas
- ✅ Conclusão de tarefas
- ✅ Exclusão de tarefas


## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Aplicação Mark L rodando em `http://localhost:3000`
- API Mark L rodando em `http://localhost:3333`

### 1. Clone o repositório:
```bash
git clone https://github.com/isadoraada/cypress-express-markL
cd cypress-express-mark
```

### 2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

### 3. Execute todos os testes e gere relatório:
```bash
npm run test:allure
# ou
yarn test:allure
```

### 4. Executar apenas os testes:
```bash
npm run cy:run
# ou
yarn cy:run
```

### 5. Abrir interface interativa do Cypress:
```bash
npm run cy:open
# ou
yarn cy:open
```

### 6. Gerar e visualizar relatório Allure:
```bash
# Gerar relatório
npm run allure:report
# ou
yarn allure:report

# Abrir relatório no navegador
npm run allure:open
# ou
yarn allure:open
```

![Allure Report](images/report.png)

