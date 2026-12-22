---
id: authentication
title: "Chaves de acesso: escopos e limites"
description: "Crie uma chave de acesso do HabitForge, escolha o que ela pode ler, mudar ou excluir, veja-a de novo até dez minutos depois de entrar e respeite os limites."
slug: /developers/authentication
sidebar_label: Chaves de acesso
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desenvolvedores
---

# Chaves de acesso

**Uma chave de acesso deixa o seu próprio script usar o HabitForge como você, dentro do que você marcar.** Ela começa com `hf_pat_` e
vai no cabeçalho `Authorization`.

## Como se cria uma chave? {#how-do-you-make-a-key}

1. Abra **Configurações → Outros apps** e escolha **Criar uma chave**.
2. Dê a ela o nome do lugar em que vai ficar, por exemplo *Soma da manhã na minha planilha*.
3. Marque o que ela pode fazer, grupo por grupo. **Ler** já vem marcado; **Mudar** e **Excluir**, não.
4. Escolha quanto tempo ela dura: 30, 90 ou 365 dias. Uma chave que só lê também pode não expirar nunca.
5. Copie a chave. O HabitForge a mostra inteira só desta vez.

## Dá para ver uma chave de novo? {#can-you-see-a-key-again}

Sim, até **dez minutos depois de entrar na conta**. Passado esse tempo, o HabitForge pede que você entre de novo e então a mostra. Com o
login em duas etapas ligado, ele também pede um código. Alguém que encontre o seu notebook aberto uma hora depois não consegue ler as suas
chaves na tela.

## O que significam os escopos? {#what-do-the-scopes-mean}

| Escopo | O que a chave pode fazer |
|---|---|
| `habits:read` · `habits:write` · `habits:delete` | Ver, mudar e excluir os seus hábitos, com as agendas e pausas deles |
| `checkins:read` · `checkins:write` · `checkins:delete` | Ver os seus check-ins, fazer check-in e desfazer um |
| `settings:read` · `settings:write` | Ver e mudar as suas configurações |
| `notifications:read` · `notifications:write` | Ver as suas notificações e marcá-las como lidas |
| `points:read` · `achievements:read` | Ver os seus pontos e as conquistas que você desbloqueou |
| `household:read` · `friends:read` · `challenges:read` | Ver a sua família, a atividade das suas amizades e os seus desafios, só para leitura |
| `calendar:read` | Ler juntos os dias dos seus hábitos e as datas dos desafios |

## Como se substitui ou remove uma chave? {#how-do-you-replace-or-remove-a-key}

**Substituir** emite uma chave nova e mantém a antiga funcionando por 24 horas, para um script poder ser trocado sem
interrupção. **Remover** encerra uma chave na hora.

## Como um app se conecta sem uma chave? {#how-does-an-app-connect-without-a-key}

Um assistente ou outro app usa a [conexão MCP](./mcp.md): ele manda você a uma página do HabitForge, você marca o que
ele pode alcançar, e ele nunca vê chave nenhuma.

## Quais são os limites de uso? {#what-are-the-rate-limits}

Cada chave e cada app conectado pode enviar **120 requisições por minuto**. A sua conta também tem um total diário, definido
pelo seu plano e dividido entre todas as chaves e apps, então criar mais chaves nunca o aumenta. Os cabeçalhos `RateLimit-Limit`,
`RateLimit-Remaining` e `RateLimit-Reset` dizem em que ponto você está; acima de um limite, a API responde `429` com
`Retry-After`.

## Como é um erro? {#what-does-an-error-look-like}

```json
{ "error": { "code": "scope_required", "message": "This credential needs the habits:delete permission.", "details": { "scope": "habits:delete" }, "correlation_id": "req_…" } }
```

Programe com base em `code`; `message` é para pessoas. Uma regra do HabitForge, como o limite de hábitos do seu plano, responde
`409 conflict` com a regra em `message`. Cite o `correlation_id` se escrever para nós sobre uma requisição.

| Status | Em geral significa |
|---|---|
| `400` | Falta um campo, ou ele não é permitido |
| `401` | A chave está ausente, expirou ou foi removida |
| `403` | A chave não tem um escopo, ou você precisa entrar de novo para ver uma chave |
| `404` | Nada seu nesse endereço |
| `409` | Uma regra do HabitForge recusou a mudança |
| `429` | Requisições demais; espere o tempo de `Retry-After` |
