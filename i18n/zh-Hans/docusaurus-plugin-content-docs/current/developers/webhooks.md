---
id: webhooks
title: "HabitForge Webhook：事件和签名"
description: "当习惯、打卡、暂停或成就发生变化时，让 HabitForge 通知你的服务器：有哪些事件，怎样按 Standard Webhooks 核对签名，失败后何时重试，以及怎样测试。"
slug: /developers/webhooks
sidebar_label: Webhook
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 开发者
---

# Webhook

**当你的账户中有变化时，HabitForge 会通知你的服务器，并附上签名，让你的服务器能够核对消息确实来自我们。** 在**设置 → 其他应用 → Webhook** 中添加地址，选择事件，并核对每个请求的签名。

## 有哪些事件？ {#which-events-are-there}

Webhook 只涉及你自己的账户。共享的内容（家庭、好友、挑战）不会触发任何事件。

| 事件 | 何时发送 |
|---|---|
| `habit.created` · `habit.updated` · `habit.deleted` | 你添加、更改或删除习惯 |
| `habit.paused` · `habit.resumed` | 你暂停习惯，或习惯恢复 |
| `completion.created` · `completion.deleted` | 你打卡，或撤销打卡 |
| `achievement.unlocked` | 你解锁成就 |
| `webhook.test` | 你发送测试事件 |

每个事件携带的字段与 API 为该记录返回的字段相同，不会更多。[OpenAPI 文件](./api.md#where-is-the-full-reference)列出了这些字段。

## 接受哪些地址？ {#which-addresses-are-accepted}

- 只接受 `https://`，端口为 443 或 8443。
- 绝不接受私有或本地地址：`localhost`、`127.0.0.1`、`10.x.x.x`、`192.168.x.x`、链路本地地址或云元数据地址。解析到这些地址的主机名同样会被拒绝，注册时和发送时都会检查。

## 请求携带什么？ {#what-does-a-request-carry}

HabitForge 遵循 <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>。每个请求都有 `webhook-id`（每次重试都相同，可用来忽略重复）、`webhook-timestamp`（自 1970 年起的秒数）和 `webhook-signature`（`v1,` 加上 base64 编码的 HMAC-SHA256；更换密钥期间会有多个）。

签名密钥以 `whsec_` 开头。你可以按照与访问密钥相同的[十分钟规则](./authentication.md#can-you-see-a-key-again)再次查看它。更换密钥后的 24 小时内，会同时用两个密钥签名。

## 怎样核对请求？ {#how-do-you-check-a-request}

请在解析之前核对，并使用你收到的原始字节。

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.HABITFORGE_WEBHOOK_SECRET); // whsec_… 的值

app.post('/hooks/habitforge', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // 签名错误或时间戳过旧时会抛出异常
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // 尽快响应，稍后再处理
  res.sendStatus(200);
});
```

使用其他语言时：将 `whsec_` 之后的密钥从 base64 解码，用 HMAC-SHA256 对 `webhook-id + "." + webhook-timestamp + "." + raw body` 签名，再编码为 base64，以恒定时间与每个 `v1,` 的值比较，并拒绝与当前时间相差超过 300 秒的时间戳。

## 如果你的服务器没有响应？ {#what-if-your-server-does-not-answer}

任何 `2xx` 都算作已送达。其他响应都是失败的尝试：会立即重试，然后在 5 秒、5 分钟、30 分钟、2 小时、5 小时、10 小时和 10 小时后重试。八次全部失败的发送会留在记录中，随时可以再次发送。

只有两种情况会关闭地址：**`410 Gone`**（立即生效；停用地址时请返回它），或**连续失败 5 天**，期间没有一次送达。关闭时，HabitForge 会通过邮件告诉你最后一次错误。

## 怎样测试、重发和暂停？ {#how-do-you-test-replay-and-pause}

**发送测试事件**会立即发送 `webhook.test`。**发送记录**列出每次尝试的状态、响应码，以及下一次重试的时间。**再次发送**会以相同的 `webhook-id` 重复一次发送。**暂停**会停止发送，直到你恢复。
