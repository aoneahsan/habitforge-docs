---
id: authentication
title: "アクセスキー：スコープとリクエスト上限"
description: "HabitForgeのアクセスキーを作り、読み取り、変更、削除の範囲を選ぶ方法です。ログインから10分以内にもう一度表示するしくみと、リクエストの上限も説明します。"
slug: /developers/authentication
sidebar_label: アクセスキー
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 開発者
---

# アクセスキー

**アクセスキーがあれば、自分のスクリプトから、チェックを付けた範囲で、自分としてHabitForgeを使えます**。キーは`hf_pat_`で始まり、`Authorization`ヘッダーに入れて送ります。

## キーを作る {#how-do-you-make-a-key}

1. 「**設定 → 外部アプリ**」を開き、「**キーを作る**」を選びます。
2. 使う場所がわかる名前を付けます。たとえば「朝の集計を表計算へ」。
3. できることに、グループごとにチェックを付けます。「**読み取り**」には初めからチェックが付いていて、「**変更**」と「**削除**」には付いていません。
4. 有効期間を30日、90日、365日から選びます。読み取りだけのキーなら、無期限にもできます。
5. コピーします。HabitForgeがキーの全体を表示するのは、このときだけです。

## キーをもう一度見る {#can-you-see-a-key-again}

**ログインから10分以内**なら見られます。それを過ぎると、もう一度ログインしてから表示します。2段階ログインがオンの場合は、コードも求めます。1時間後に、開いたままのノートパソコンを誰かが見つけても、画面からキーを読むことはできません。

## スコープの意味 {#what-do-the-scopes-mean}

| スコープ | キーでできること |
|---|---|
| `habits:read` · `habits:write` · `habits:delete` | 習慣と、その予定と一時停止を見る、変更する、削除する |
| `checkins:read` · `checkins:write` · `checkins:delete` | チェックインを見る、チェックインする、チェックインを取り消す |
| `settings:read` · `settings:write` | 設定を見る、変更する |
| `notifications:read` · `notifications:write` | 通知を見る、既読にする |
| `points:read` · `achievements:read` | ポイントと、解除した実績を見る |
| `household:read` · `friends:read` · `challenges:read` | 世帯、友だちの活動、チャレンジを見る（読み取りのみ） |
| `calendar:read` | 習慣の日とチャレンジの日付を、まとめて読み取る |

## キーを交換する、削除する {#how-do-you-replace-or-remove-a-key}

「**交換**」を押すと新しいキーを発行し、以前のキーも24時間は使えます。その間に、スクリプトを止めずに差し替えられます。「**削除**」を押すと、キーはすぐに使えなくなります。

## キーを使わずにアプリをつなぐ {#how-does-an-app-connect-without-a-key}

アシスタントやほかのアプリは、[MCPの接続](./mcp.md)を使います。HabitForgeのページが開くので、アクセスできる範囲にチェックを付けます。アプリがキーを見ることはありません。

## リクエストの上限 {#what-are-the-rate-limits}

キーと接続中のアプリは、それぞれ**1分に120件**までリクエストを送れます。これとは別に、プランで決まる1日の合計がアカウントにあり、すべてのキーとアプリで分け合います。キーを増やしても、合計は増えません。今の状況は`RateLimit-Limit`、`RateLimit-Remaining`、`RateLimit-Reset`のヘッダーでわかります。上限を超えると、APIは`Retry-After`を付けて`429`を返します。

## エラーの形 {#what-does-an-error-look-like}

```json
{ "error": { "code": "scope_required", "message": "This credential needs the habits:delete permission.", "details": { "scope": "habits:delete" }, "correlation_id": "req_…" } }
```

プログラムでは`code`を使って判断してください。`message`は人が読むためのものです。プランの習慣の上限など、HabitForgeのルールに当たった場合は`409 conflict`を返し、そのルールを`message`に入れます。リクエストについてお問い合わせいただくときは、`correlation_id`を書き添えてください。

| ステータス | 主な意味 |
|---|---|
| `400` | フィールドが足りないか、使えないものが入っている |
| `401` | キーがない、期限が切れた、または削除された |
| `403` | キーにスコープがない、またはキーを見るためにもう一度ログインが必要 |
| `404` | そのアドレスに、あなたのものはない |
| `409` | HabitForgeのルールにより、変更できなかった |
| `429` | リクエストが多すぎる。`Retry-After`の時間だけ待つ |
