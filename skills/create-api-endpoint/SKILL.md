---
name: create-api-endpoint
description: Cria um novo endpoint de API (controller + rota) seguindo o padrão da empresa.
---

# Criar Novo Endpoint de API

Quando solicitado a criar uma nova API, esta skill deve ser usada.

## Passo a Passo (**Obrigatório**)
1.  Leia a documentação em `references/api-spec.md`.
2.  **Use o script `scripts/setup-route.sh` para gerar a estrutura de pastas.**
3.  Utilize o template `assets/controller.template` para criar o controller.
4.  Adicione as rotas no arquivo de rotas principal.

## Contexto de Ação
- **SEMPRE, antes de iniciar uma implementação, ME PERGUNTE se vou querer criar uma nova branch do git para isso (se eu disser confirmar, rode o comando "git checkout -b [nome-da-nova-branch]". Senão, pode seguir, normalmente, com a implementação, sem uma nova branch do git)**
- Se o usuário mencionar "endpoints de usuários", use `user` como nome.
- Prefira usar o script ao invés de escrever o código manualmente.
