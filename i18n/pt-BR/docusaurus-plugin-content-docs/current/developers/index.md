---
id: index
title: "Desenvolvedores: API, MCP e webhooks"
description: "Use o HabitForge em um script, um assistente de IA, outro app ou no seu calendário: uma API, uma conexão MCP, webhooks assinados e login em duas etapas."
slug: /developers
sidebar_label: Visão geral
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desenvolvedores
---

# HabitForge para desenvolvedores

**Os seus hábitos não precisam viver só no HabitForge.** Uma planilha pode somar os seus check-ins toda manhã,
o Claude pode fazer o seu check-in quando você conta que foi correr, e o seu próprio servidor pode saber no momento em que uma sequência
termina. Tudo aqui funciona em todos os planos, inclusive no Grátis, e cada porta só se abre até onde você marcar.

## De qual você precisa? {#which-one-do-you-need}

| Você quer | Use |
|---|---|
| Um script ou um app seu que leia ou mude os seus hábitos | Uma [chave de acesso](./authentication.md) e a [API](./api.md) |
| Claude, ChatGPT, Claude Code ou Cursor trabalhando com os seus hábitos | A [conexão MCP](./mcp.md) |
| O seu servidor avisado quando algo muda | [Webhooks](./webhooks.md) |
| Os dias dos seus hábitos e as datas dos desafios no Google Calendar, no Outlook ou no Apple Calendar | Um [feed de calendário](./calendar-feed.md) |
| A sua conta protegida enquanto tudo isso está ligado | O [login em duas etapas](./two-step-sign-in.md) |

## O que fica ao alcance? {#what-can-it-reach}

- **O que é seu, por inteiro:** hábitos, com as agendas e pausas deles, check-ins, configurações e notificações. Pontos e
  conquistas podem ser lidos; eles são ganhos, nunca escritos.
- **O que é compartilhado, só para leitura:** a família de que você faz parte, as suas amizades e os posts delas como aparecem no seu feed, e os
  desafios de que você participa. Nada de fora do HabitForge publica, comenta, curte, convida, entra ou sai.
- **Nunca:** os hábitos de outra pessoa, o que a administração vê e os seus pagamentos.

## O que vale em qualquer dos caminhos? {#what-holds-whichever-way-you-use}

- Uma chave ou um assistente age como você, e não vai além disso. O banco de dados confere cada linha com a sua conta, então uma
  conexão não alcança o que a sua própria tela não alcança.
- Excluir nunca vem ligado. É uma marcação à parte, e um assistente que queira excluir algo manda
  você ao HabitForge para confirmar antes.
- Cada chave, conexão e endereço de webhook aparece em **Configurações → Outros apps**, de onde você pode removê-lo na
  hora. Você recebe um e-mail quando um é adicionado.

| Limite | Grátis | Pro | Família |
|---|---|---|---|
| Chaves de acesso | 5 | 25 | 50 |
| Requisições à API por dia | 5.000 | 50.000 | 100.000 |
| Endereços de webhook | 3 | 20 | 40 |
| Conexões de assistentes | 3 | 10 | 25 |
| Feeds de calendário | 2 | 10 | 20 |
