# Agenda de Contatos

Aplicação web em Angular para gerenciar uma agenda de contatos com nome, telefone e e-mail.

## Funcionalidades

- Cadastrar novos contatos
- Editar contatos existentes
- Excluir um contato individual
- Excluir todos os contatos de uma vez
- Persistência local via `localStorage`

## Como executar

```bash
npm install
npm start
```

Depois abra no navegador:

- **Safari (recomendado):** [http://127.0.0.1:4200/login](http://127.0.0.1:4200/login)
- **Outros navegadores:** [http://localhost:4200/login](http://localhost:4200/login)

> **Importante:** não abra o arquivo `index.html` diretamente pelo Finder. A aplicação precisa estar rodando com `npm start`.

### Login

- **Usuário:** `admin`
- **Senha:** `123456`

### Safari não abre?

1. Confirme que o terminal exibe `Application bundle generation complete` após `npm start`
2. Use `http://127.0.0.1:4200/login` em vez de `localhost`
3. Não use `https://` — o servidor local usa apenas `http://`

## Build de produção

```bash
npm run build
```

Os arquivos gerados ficam em `dist/agenda-contatos`.
