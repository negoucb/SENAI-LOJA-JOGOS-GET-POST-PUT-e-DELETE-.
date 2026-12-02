# Loja de Jogos — Angular + JSON-Server

Atividade SENAI "Framework Front-End com Consumo de API".
Listagem, cadastro, edição e exclusão de produtos consumindo uma API REST (JSON-Server).

## Tecnologias
Angular 15 · Bootstrap 5 · TypeScript · JSON-Server 0.17 · HttpClient

## Estrutura
- `src/app/servicos/produto.service.ts` – Service com GET, POST, PUT e DELETE
- `src/app/componentes/painel-principal` – lista de produtos (consome a API)
- `src/app/componentes/cadastro-produto` – formulário de cadastro/edição
- `src/app/componentes/menu` e `rodape` – navegação e rodapé
- `db.json` – "banco de dados" do JSON-Server

## Como executar
Use dois terminais (Git Bash ou Prompt de Comando) dentro da pasta do projeto:

```
npm install
npm run api      # terminal 1 -> API em http://localhost:3000/produtos
npm start        # terminal 2 -> site em http://localhost:4200
```

## Rotas
| Rota | Função |
|------|--------|
| `/painel-principal` | Lista de produtos |
| `/cadastro-produto` | Cadastrar produto (POST) |
| `/cadastro-produto/:id` | Editar produto (PUT) |
