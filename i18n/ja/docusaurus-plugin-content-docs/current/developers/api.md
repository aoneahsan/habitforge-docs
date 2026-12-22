---
id: api
title: "HabitForge API：アドレスとOpenAPI"
description: "HabitForgeのREST APIについて。ベースアドレス、全ルートを載せたOpenAPI 3.1のファイル、リソース、ページ送り、上限、エラーの形を説明します。"
slug: /developers/api
sidebar_label: APIリファレンス
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 開発者
---

# HabitForge API

**習慣を扱うREST APIは1つです。同じソースから作ったOpenAPIファイルに、すべてが書いてあります。**

## ベースアドレス {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## 完全なリファレンス {#where-is-the-full-reference}

| ファイル | アドレス |
|---|---|
| OpenAPI 3.1（JSON） | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| 同じ内容のMarkdown | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

どちらも、APIを動かしているコードから作ります。そのため、存在しないルートが載ることも、存在するルートが抜けることもありません。

## リソース {#what-are-the-resources}

| リソース | 内容 | できること |
|---|---|---|
| `habits` | 習慣：きっかけ、ルーティン、ごほうび、リマインダー、予定の日 | 一覧、取得、作成、更新、削除 |
| `habit_schedules` | 習慣のこれまでの予定すべて。新しいものは今日から始まる | 一覧、取得、作成 |
| `habit_pauses` | 習慣ごとの、一時停止した日と再開した日 | 一覧、取得、作成、更新 |
| `checkins` | 習慣を達成したと記録した、すべての日 | 一覧、取得、作成、削除 |
| `settings` | 言語、週の始まり、タイムゾーン、リマインダー、外観 | 一覧、取得、更新 |
| `notifications` | 通知と、既読かどうか | 一覧、取得、更新 |
| `points` · `achievements` | 得たポイントと、解除した実績 | 一覧、取得 |
| `household` · `household_members` | 世帯と、入っている人 | 一覧、取得 |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | 友だちとその活動（フィードに表示される範囲） | 一覧、取得 |
| `challenges` · `challenge_members` | 参加しているチャレンジと、参加者 | 一覧、取得 |
| `habit_days` · `challenge_days` · `calendar` | 予定の日と、チャレンジの日付 | 一覧、取得 |

APIからのチェックインは、ダッシュボードでのチェックインとまったく同じに数えます。連続記録、ロープ、ポイントは同じように変わり、チェックインできる期間も同じです。

## ページ送り {#how-does-pagination-work}

一覧は**1ページ20行**で、**最大50行**です。続きがあるページには`meta.next_cursor`が入ります。それを`cursor`として送ると、次のページが返ります。カーソルはしおりなので、読んでいる間にチェックインしても、行がずれることはありません。

## 上限とエラー {#what-about-limits-and-errors}

どのルートでも同じです。[アクセスキー](./authentication.md#what-are-the-rate-limits)をご覧ください。
