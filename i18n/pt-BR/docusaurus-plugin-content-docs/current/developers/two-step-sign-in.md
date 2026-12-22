---
id: two-step-sign-in
title: "Login em duas etapas no HabitForge"
description: "Ligue o login em duas etapas do HabitForge com um app autenticador: códigos de recuperação, navegador lembrado por sete dias e o que fazer sem o celular."
slug: /developers/two-step-sign-in
sidebar_label: Login em duas etapas
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desenvolvedores
---

# Login em duas etapas

**O login em duas etapas acrescenta, depois do Google, um código de seis dígitos do seu celular,** então uma sessão do Google roubada não basta
para abrir os seus hábitos, as suas chaves ou os seus apps conectados.

## Como se liga? {#how-do-you-turn-it-on}

1. Abra **Configurações → Segurança** e escolha **Ligar o login em duas etapas**.
2. Escaneie o código com um app autenticador (Google Authenticator, 1Password, Authy ou qualquer app TOTP), ou digite a
   chave que ele mostra.
3. Digite os seis dígitos que o app der a você.
4. Salve os dez códigos de recuperação e marque que os salvou.

## Para que servem os códigos de recuperação? {#what-are-recovery-codes-for}

Cada um deixa você entrar uma vez sem o celular. O HabitForge os mostra quando você liga as duas etapas e nunca mais;
**Gerar novos códigos de recuperação** substitui o conjunto inteiro. Guarde-os em um lugar que não seja o celular, como um gerenciador de senhas. Usar
um envia um e-mail a você, para você saber se não foi você.

## O que faz “Lembrar deste navegador”? {#what-does-remember-this-browser-do}

Na tela do código, você pode marcar **Lembrar deste navegador por 7 dias**. A opção fica desligada, a menos que você marque. Durante essa semana,
este navegador pula o código; o Google continua sendo pedido todas as vezes. Um navegador lembrado nunca vale para mostrar uma
chave de novo nem para as páginas de administração, que sempre querem um código novo. **Configurações → Segurança** lista os navegadores
lembrados, e **Esquecer** encerra um na hora.

## Onde mais ele pede um código? {#where-else-does-it-ask-for-a-code}

Antes de o HabitForge mostrar de novo uma chave de acesso, um segredo de webhook ou o endereço de um feed, e quando você aprova um
assistente. Um assistente que só pode ler dispensa o código em um navegador lembrado; um que possa mudar ou
excluir alguma coisa sempre pede.

## Perdeu o celular e os códigos? {#lost-your-phone-and-your-codes}

Escreva para nós pela [Ajuda](https://habitforge.aoneahsan.com/help). O suporte confere que é você antes de desligar o login em duas
etapas, dá a você uma referência que começa com `HF-`, e o HabitForge envia um e-mail quando estiver feito, para você poder
configurá-lo de novo no celular novo.

## Quem administra precisa usá-lo? {#do-admins-have-to-use-it}

Sim. A própria equipe do HabitForge não consegue abrir uma página de administração sem um código digitado naquele mesmo login.
