---
id: webhooks
title: "Webhooks do HabitForge: eventos e assinatura"
description: "Receba do HabitForge um aviso no seu servidor quando um hábito, check-in, pausa ou conquista muda: eventos, assinatura Standard Webhooks, tentativas e testes."
slug: /developers/webhooks
sidebar_label: Webhooks
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desenvolvedores
---

# Webhooks

**O HabitForge avisa o seu servidor quando algo muda na sua conta, com uma assinatura para ele poder verificar que o aviso veio
de nós.** Adicione um endereço em **Configurações → Outros apps → Webhooks**, escolha os eventos e verifique a assinatura em
cada requisição.

## Que eventos existem? {#which-events-are-there}

Os webhooks cobrem a sua própria conta. Nada do que é compartilhado (família, amizades, desafios) envia um.

| Evento | Enviado quando |
|---|---|
| `habit.created` · `habit.updated` · `habit.deleted` | Você adiciona, muda ou exclui um hábito |
| `habit.paused` · `habit.resumed` | Você pausa um hábito, ou ele é retomado |
| `completion.created` · `completion.deleted` | Você faz check-in, ou desfaz um |
| `achievement.unlocked` | Você desbloqueia uma conquista |
| `webhook.test` | Você envia um evento de teste |

Cada conteúdo traz os mesmos campos que a API devolve para aquele registro, e nada mais. O
[arquivo OpenAPI](./api.md#where-is-the-full-reference) os lista.

## Que endereços são aceitos? {#which-addresses-are-accepted}

- Só `https://`, na porta 443 ou 8443.
- Nunca um endereço privado ou local: `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, endereços link-local ou
  endereços de metadados de nuvem. Um nome de host que resolva para um deles também é recusado, no cadastro e no envio.

## O que vem em uma requisição? {#what-does-a-request-carry}

O HabitForge segue o <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>. Cada requisição traz `webhook-id` (o
mesmo em cada nova tentativa: use-o para ignorar uma repetição), `webhook-timestamp` (segundos desde 1970) e
`webhook-signature` (`v1,` e um HMAC-SHA256 em base64; mais de uma durante a troca do segredo).

O segredo de assinatura começa com `whsec_`. Você pode vê-lo de novo pela mesma
[regra dos dez minutos](./authentication.md#can-you-see-a-key-again) de uma chave. Na troca, as mensagens são assinadas com os dois segredos por 24
horas.

## Como se verifica uma requisição? {#how-do-you-check-a-request}

Verifique antes de interpretar o conteúdo, sobre os bytes exatos que você recebeu.

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.HABITFORGE_WEBHOOK_SECRET); // o valor whsec_…

app.post('/hooks/habitforge', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // gera um erro se a assinatura não confere ou o horário é antigo
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // responda rápido, faça o trabalho depois
  res.sendStatus(200);
});
```

Em qualquer outra linguagem: decodifique de base64 o que vem depois de `whsec_` no segredo, assine
`webhook-id + "." + webhook-timestamp + "." + raw body` com HMAC-SHA256, passe o resultado para base64, compare com cada valor `v1,`
em tempo constante e recuse um horário a mais de 300 segundos de agora.

## E se o seu servidor não responder? {#what-if-your-server-does-not-answer}

Qualquer `2xx` conta como entregue. O resto é uma tentativa que falhou, repetida na hora e depois de 5 segundos, 5
minutos, 30 minutos, 2 horas, 5 horas, 10 horas e 10 horas. Uma entrega que falha nas oito fica no registro,
pronta para ser enviada de novo.

Um endereço só é desligado por **`410 Gone`** (na hora; responda assim quando aposentar um endereço) ou por **5
dias de falhas** sem que nenhuma entrega passe. Quando isso acontece, o HabitForge envia a você por e-mail o último erro.

## Como testar, reenviar e pausar? {#how-do-you-test-replay-and-pause}

**Enviar um evento de teste** manda `webhook.test` agora. **Entregas** lista cada tentativa com o status, o
código de resposta e a hora da próxima. **Enviar de novo** repete uma entrega com o mesmo `webhook-id`.
**Pausar** interrompe os envios até você retomar.
