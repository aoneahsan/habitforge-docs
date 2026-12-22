---
id: api
title: "API do HabitForge: endereço e OpenAPI"
description: "A API REST do HabitForge: o endereço base, o arquivo OpenAPI 3.1 com todas as rotas e campos, os recursos, a paginação por cursor, os limites e os erros."
slug: /developers/api
sidebar_label: Referência da API
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desenvolvedores
---

# A API do HabitForge

**Uma só API REST para os seus hábitos, descrita por inteiro em um arquivo OpenAPI gerado a partir do mesmo código.**

## Qual é o endereço base? {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## Onde está a referência completa? {#where-is-the-full-reference}

| Arquivo | Endereço |
|---|---|
| OpenAPI 3.1, em JSON | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| O mesmo, em Markdown | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

Os dois vêm do código que a API executa, então nenhum lista uma rota que não existe nem esquece uma que existe.

## Quais são os recursos? {#what-are-the-resources}

| Recurso | O que contém | Permite |
|---|---|---|
| `habits` | Os seus hábitos: gatilho, rotina, recompensa, lembrete, dias previstos | listar, obter, criar, atualizar, excluir |
| `habit_schedules` | Todas as agendas que um hábito já teve; uma nova começa hoje | listar, obter, criar |
| `habit_pauses` | Quando cada hábito foi pausado e retomado | listar, obter, criar, atualizar |
| `checkins` | Todos os dias em que você marcou um hábito como feito | listar, obter, criar, excluir |
| `settings` | Idioma, início da semana, fuso horário, lembretes, aparência | listar, obter, atualizar |
| `notifications` | As suas notificações e se você as leu | listar, obter, atualizar |
| `points` · `achievements` | O que você ganhou e desbloqueou | listar, obter |
| `household` · `household_members` | A sua família e quem faz parte dela | listar, obter |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | As suas amizades e a atividade delas, como aparece no seu feed | listar, obter |
| `challenges` · `challenge_members` | Os desafios de que você participa e quem está neles | listar, obter |
| `habit_days` · `challenge_days` · `calendar` | Os dias previstos dos seus hábitos e as datas dos desafios | listar, obter |

Um check-in feito pela API conta exatamente como um feito no painel: a sequência, a corda e os
pontos mudam do mesmo jeito, e o prazo de check-in também vale.

## Como funciona a paginação? {#how-does-pagination-work}

As listas vêm com **20 linhas por página**, **50 no máximo**. Uma página com mais linhas depois dela traz `meta.next_cursor`; envie-o
de volta como `cursor` para obter a página seguinte. Um cursor é um marcador de página, então um check-in feito enquanto você lê não desloca
as linhas.

## E os limites e erros? {#what-about-limits-and-errors}

São os mesmos em todas as rotas: veja [Chaves de acesso](./authentication.md#what-are-the-rate-limits).
