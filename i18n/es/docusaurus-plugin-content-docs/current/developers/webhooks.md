---
id: webhooks
title: "Webhooks de HabitForge: eventos y firmas"
description: "Haz que HabitForge avise a tu servidor cuando cambia un hábito, un registro, una pausa o un logro: los eventos, la firma, los reintentos y cómo probarlo."
slug: /developers/webhooks
sidebar_label: Webhooks
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desarrolladores
---

# Webhooks

**HabitForge le avisa a tu servidor cuando algo cambia en tu cuenta, con una firma para que tu servidor compruebe que viene
de nosotros.** Agrega una dirección en **Configuración → Otras apps → Webhooks**, elige sus eventos y comprueba la firma en
cada solicitud.

## ¿Qué eventos hay? {#which-events-are-there}

Los webhooks cubren tu propia cuenta. Nada de lo compartido (hogar, amistades, retos) envía uno.

| Evento | Se envía cuando |
|---|---|
| `habit.created` · `habit.updated` · `habit.deleted` | Agregas, cambias o eliminas un hábito |
| `habit.paused` · `habit.resumed` | Pausas un hábito o se reanuda |
| `completion.created` · `completion.deleted` | Registras, o deshaces un registro |
| `achievement.unlocked` | Desbloqueas un logro |
| `webhook.test` | Envías un evento de prueba |

Cada envío lleva los mismos campos que la API devuelve para ese dato, ninguno más. El
[archivo OpenAPI](./api.md#where-is-the-full-reference) los enumera.

## ¿Qué direcciones se aceptan? {#which-addresses-are-accepted}

- Solo `https://`, en el puerto 443 o el 8443.
- Nunca una dirección privada o local: `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, direcciones de enlace local ni
  direcciones de metadatos de la nube. Un nombre de host que resuelva a una de ellas también se rechaza, al agregarlo y al enviar.

## ¿Qué lleva una solicitud? {#what-does-a-request-carry}

HabitForge sigue <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>. Cada solicitud tiene `webhook-id` (el
mismo en cada reintento: úsalo para ignorar una repetición), `webhook-timestamp` (segundos desde 1970) y
`webhook-signature` (`v1,` y un HMAC-SHA256 en base64; más de uno durante el cambio de un secreto).

El secreto de firma empieza con `whsec_`. Puedes volver a verlo con la misma
[regla de los diez minutos](./authentication.md#can-you-see-a-key-again) que una clave. Al reemplazarlo, se firma con los dos secretos durante 24
horas.

## ¿Cómo se comprueba una solicitud? {#how-do-you-check-a-request}

Comprueba antes de interpretar el contenido, contra los bytes exactos que recibiste.

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.HABITFORGE_WEBHOOK_SECRET); // el valor whsec_…

app.post('/hooks/habitforge', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // lanza un error si la firma no es válida o la marca de tiempo es vieja
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // responde rápido, haz el trabajo después
  res.sendStatus(200);
});
```

En cualquier otro lenguaje: decodifica de base64 lo que sigue a `whsec_` en el secreto, firma
`webhook-id + "." + webhook-timestamp + "." + raw body` con HMAC-SHA256, pásalo a base64, compáralo con cada valor `v1,`
en tiempo constante, y rechaza una marca de tiempo a más de 300 segundos de la hora actual.

## ¿Y si tu servidor no responde? {#what-if-your-server-does-not-answer}

Cualquier `2xx` cuenta como entregado. Todo lo demás es un intento fallido, que se repite de inmediato y después a los 5 segundos, 5
minutos, 30 minutos, 2 horas, 5 horas, 10 horas y 10 horas. Una entrega que falla las ocho veces se queda en el registro,
lista para enviarse otra vez.

Una dirección solo se desactiva por un **`410 Gone`** (al instante; responde así cuando retires una dirección) o por **5
días de fallos** sin que pase ni una entrega. Cuando ocurre, HabitForge te envía el último error por correo.

## ¿Cómo se prueba, se repite y se pausa? {#how-do-you-test-replay-and-pause}

**Enviar un evento de prueba** manda `webhook.test` en ese momento. **Entregas** enumera cada intento con su estado, el
código de respuesta y cuándo toca el próximo reintento. **Enviar otra vez** repite una entrega con el mismo `webhook-id`.
**Pausar** detiene los envíos hasta que reanudes.
