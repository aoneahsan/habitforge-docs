---
id: calendar-feed
title: "Seus hábitos em qualquer app de calendário"
description: "Assine no Google Calendar, Outlook ou Apple Calendar os dias dos seus hábitos e as datas dos desafios, em um feed só de leitura que você encerra quando quiser."
slug: /developers/calendar-feed
sidebar_label: Feed de calendário
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desenvolvedores
---

# Feed de calendário

**Um feed de calendário põe os dias dos seus hábitos e as datas dos desafios no calendário que você já olha.** Ele se atualiza
sozinho e só pode ser lido.

## Como se assina? {#how-do-you-subscribe}

1. Abra **Configurações → Outros apps → Feed de calendário** e escolha **Criar um feed**.
2. Copie o endereço dele.
3. No Google Calendar, escolha **Other calendars → From URL**; no Outlook, **Add calendar → Subscribe from web**; no
   Apple Calendar, **File → New Calendar Subscription**. Cole o endereço.

Os apps de calendário buscam um feed no ritmo deles, muitas vezes a cada poucas horas, então uma mudança pode demorar um pouco para aparecer.

## O que há nele? {#what-is-in-it}

Cada hábito ativo nos dias em que está previsto, de uma semana atrás até oito semanas à frente, no horário do lembrete, e o
primeiro e o último dia de cada desafio de que você participa. Os hábitos pausados saem enquanto a pausa estiver em aberto.

## O endereço é um segredo? {#is-the-address-a-secret}

Sim. Qualquer pessoa com ele pode ler o feed, então trate-o como uma chave: ele traz o próprio token `hf_cal_`, que só lê
este feed. Você pode ver o endereço de novo pela [regra dos dez minutos](./authentication.md#can-you-see-a-key-again).

## Como se encerra um feed? {#how-do-you-stop-a-feed}

Use **Remover** em Configurações → Outros apps. O endereço para de funcionar na hora, e o seu app de calendário mostra o
calendário como vazio ou inacessível.
