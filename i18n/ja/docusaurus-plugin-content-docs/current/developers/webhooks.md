---
id: webhooks
title: "HabitForgeのWebhook：イベントと署名"
description: "習慣やチェックインが変わると、HabitForgeが自分のサーバーへ知らせます。イベント、Standard Webhooksの署名、再送、テストの方法を説明します。"
slug: /developers/webhooks
sidebar_label: Webhook
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 開発者
---

# Webhook

**アカウントで何かが変わると、HabitForgeが自分のサーバーに知らせます。メッセージには署名が付くので、私たちから届いたものかどうかを確かめられます**。「**設定 → 外部アプリ → Webhook**」で送信先を加え、イベントを選んでください。署名はリクエストのたびに確かめます。

## イベントの種類 {#which-events-are-there}

Webhookの対象は、自分のアカウントです。ほかの人と共有しているもの（世帯、友だち、チャレンジ）からは送られません。

| イベント | 送られるとき |
|---|---|
| `habit.created` · `habit.updated` · `habit.deleted` | 習慣を追加、変更、削除したとき |
| `habit.paused` · `habit.resumed` | 習慣を一時停止したとき、または習慣が再開したとき |
| `completion.created` · `completion.deleted` | チェックインしたとき、またはチェックインを取り消したとき |
| `achievement.unlocked` | 実績を解除したとき |
| `webhook.test` | テストイベントを送ったとき |

ペイロードに入るのは、その記録についてAPIが返すものと同じフィールドだけです。一覧は[OpenAPIファイル](./api.md#where-is-the-full-reference)にあります。

## 使える送信先 {#which-addresses-are-accepted}

- `https://`だけで、ポートは443か8443です。
- プライベートなアドレスやローカルのアドレスは使えません。`localhost`、`127.0.0.1`、`10.x.x.x`、`192.168.x.x`、リンクローカルアドレス、クラウドのメタデータのアドレスです。名前解決の結果がこれらになるホスト名も、登録時と送信時の両方で拒否します。

## リクエストの中身 {#what-does-a-request-carry}

HabitForgeは<a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>に従います。どのリクエストにも、`webhook-id`（再送でも同じ値なので、重複を無視するために使います）、`webhook-timestamp`（1970年からの秒数）、`webhook-signature`（`v1,`とBase64のHMAC-SHA256。シークレットの切り替え中は複数）が付きます。

署名シークレットは`whsec_`で始まります。キーと同じ[10分のルール](./authentication.md#can-you-see-a-key-again)で、もう一度見ることができます。切り替えると、24時間は両方のシークレットで署名します。

## リクエストを確かめる {#how-do-you-check-a-request}

解析する前に、受け取ったバイト列そのものに対して確かめます。

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.HABITFORGE_WEBHOOK_SECRET); // whsec_…の値

app.post('/hooks/habitforge', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // 署名が正しくないか、時刻が古いと例外になります
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // すぐに応答し、処理はあとで行います
  res.sendStatus(200);
});
```

ほかの言語では、次のようにします。`whsec_`のあとのシークレットをBase64からデコードし、`webhook-id + "." + webhook-timestamp + "." + raw body`にHMAC-SHA256で署名して、Base64にします。その値を、それぞれの`v1,`の値と一定時間の比較で照らし合わせます。時刻が今から300秒より離れているものは拒否してください。

## サーバーが応答しないとき {#what-if-your-server-does-not-answer}

`2xx`なら、どれも配信済みと数えます。それ以外は失敗で、すぐに1回、そのあと5秒、5分、30分、2時間、5時間、10時間、10時間の間隔で再送します。8回すべて失敗した配信も記録に残り、もう一度送ることができます。

送信先がオフになるのは、`410 Gone`が返ったとき（すぐにオフになります。使わなくなった送信先では、これを返してください）か、1件も届かないまま**5日間失敗が続いた**ときだけです。そのときは、最後のエラーをメールでお知らせします。

## テスト、再送、一時停止 {#how-do-you-test-replay-and-pause}

「**テストイベントを送信**」を押すと、すぐに`webhook.test`を送ります。「**配信**」には、すべての試行の状態、応答コード、次の再送の予定が並びます。「**もう一度送信**」を押すと、同じ`webhook-id`で配信をくり返します。「**一時停止**」を押すと、再開するまで送信を止めます。
