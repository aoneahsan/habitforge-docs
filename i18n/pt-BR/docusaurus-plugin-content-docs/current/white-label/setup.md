---
id: setup
title: "Como a sua cópia white-label é configurada"
description: "Os passos entre pagar por uma licença white-label do HabitForge e a sua cópia entrar no ar no seu domínio, com o seu nome, o seu logotipo e as suas cores."
sidebar_label: Configuração da sua cópia
last_update:
  date: 2026-11-14
  author: Ahsan Mahmood
topics:
  - white-label
keywords:
  - configuração white label
  - app de hábitos com domínio próprio
---

# Como a sua cópia é configurada

**Nada é configurado até confirmarmos o seu pagamento.** Você paga por transferência bancária para a nossa conta na Wise e envia a referência da transferência pela página de pagamento. A licença é emitida quando a confirmamos, e a chave e o certificado chegam ao e-mail que você informou no pedido. A página a que você chega depois de pagar lê o pedido uma vez; o que vale é o e-mail.

## 1. A sua marca {#1-your-brand}

Pedimos o que ainda faltar: o domínio que você quer, o seu logotipo (em SVG, se tiver), as suas cores e o nome pelo qual os seus integrantes conhecem você. O domínio pode ser um que você já tem; você adiciona o registro DNS que enviarmos.

## 2. A sua cópia entra no ar {#2-your-copy-goes-live}

Implantamos o HabitForge nesse domínio com o seu nome em todas as telas, nos e-mails que ele envia e no ícone do app. A cópia publica um arquivo de licença em `/.well-known/habitforge-white-label-license.json` e, ao lado dele, uma cópia do certificado.

## 3. O app Android, se você licenciou o mobile {#3-the-android-app-if-you-licensed-mobile}

Compilamos o app Android com o seu nome e o seu ícone. Ele é publicado por uma conta de desenvolvedor do Google Play em seu nome, então a página na loja, as avaliações e as taxas da loja são suas.

## 4. Qualquer pessoa pode verificar {#4-anyone-can-check-it}

A partir do dia em que a licença está ativa, a chave dela responde na [página de verificação](./verify.md).
