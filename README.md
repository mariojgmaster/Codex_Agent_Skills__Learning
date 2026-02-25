# Simple API Skills Test

Projeto de API HTTP simples em Node.js, com foco em organizacao por camadas e uso de skills no fluxo de desenvolvimento com Codex.

## Objetivo

Entregar endpoints de:

- users
- leads
- services
- cart

Seguindo regras de API da skill local:

- resposta sempre em JSON
- autenticacao obrigatoria com JWT (Bearer token)
- `201` para criacao

## Stack e arquitetura

- Runtime: Node.js (modulos nativos `http` e `url`)
- Sem framework web externo
- Estrutura em camadas:
  - `src/routes`: roteamento HTTP
  - `src/controllers`: regras de entrada/saida por recurso
  - `src/services`: dados e regras de dominio em memoria
  - `src/middlewares`: autenticacao JWT
  - `src/utils`: utilitarios HTTP

## Endpoints

Todos os endpoints exigem header:

```txt
Authorization: Bearer <token>
```

Token padrao local: `dev-token` (pode ser sobrescrito por `JWT_TOKEN`).

- `GET /` status da API
- `GET /users` lista usuarios
- `POST /users` cria usuario
- `GET /leads` lista leads
- `POST /leads` cria lead
- `GET /services` lista servicos
- `POST /services` cria servico
- `GET /cart` retorna resumo do carrinho
- `POST /cart` cria item no carrinho

## Como rodar

```bash
node src/index.js
```

Servidor em `http://localhost:3000`.

## Como testar

```bash
node --test
```

Suites atuais:

- `API - Auth`
- `API - Users`
- `API - Services`
- `API - Cart`

Arquivo principal de testes: `test/api.suites.test.js`.

## Como o projeto foi desenvolvido (usando skills)

A implementacao foi guiada pela skill local `skills/create-api-endpoint/SKILL.md`.

Fluxo aplicado:

1. Ler `references/api-spec.md` para regras de resposta JSON, JWT e `201`.
2. Perguntar sobre criacao de branch antes de implementar.
3. Executar `scripts/setup-route.sh` para gerar a estrutura base de controllers.
4. Usar `assets/controller.template` como base de padrao de controller (adaptado para HTTP nativo, sem Express).
5. Registrar rotas no roteador principal.
6. Executar teste rapido apos cada endpoint criado/alterado.

Decisoes tecnicas importantes:

- O script da skill e `.sh`; no Windows, foi executado via Git Bash (`C:\Program Files\Git\bin\bash.exe`).
- O template de controller menciona Express, mas o projeto usa `node:http`; por isso o padrao foi adaptado mantendo a intencao (controller por recurso + export explicito).
- O endpoint de lead foi desacoplado de `/users` para `/leads`, mas mantido na suite `API - Users` por criterio de categorizacao de testes.

## Boas praticas para uso de skills com Codex

1. Defina escopo curto e verificavel antes de acionar a skill.
2. Leia o `SKILL.md` completo e siga os passos obrigatorios na ordem.
3. Use scripts e templates da skill sempre que existirem.
4. Se houver regra de branch na skill, confirme com o usuario antes de editar codigo.
5. Documente qualquer adaptacao necessaria ao ambiente (ex.: `.sh` em Windows).
6. Garanta que criterios da referencia da skill virem testes automatizados.
7. Prefira skills pequenas e focadas em uma responsabilidade.
8. Evite "herdar" skill de uma tarefa para outra sem necessidade explicita.
9. Quando houver conflito entre skill e stack real do projeto, adapte com minima mudanca e registre o motivo.
10. Feche cada entrega com validacao executavel (`node --test`, `npm test`, etc.).

## Estrutura atual

```txt
src/
  app.js
  index.js
  server.js
  controllers/
    rootController.js
    user/controller.js
    lead/controller.js
    service/controller.js
    cart/controller.js
  middlewares/
    auth.js
  routes/
    index.js
  services/
    userService.js
    leadService.js
    serviceService.js
    cartService.js
  utils/
    http.js
test/
  api.suites.test.js
test-support/
  apiTestClient.js
skills/
  create-api-endpoint/
```
