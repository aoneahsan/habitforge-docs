---
id: mcp
title: "AIアシスタントをHabitForgeにつなぐ"
description: "AIアシスタントをMCPでHabitForgeにつなぐ方法です。Claude、ChatGPT、Claude Code、Cursorでの手順と、承認のページを説明します。"
slug: /developers/mcp
sidebar_label: AIアシスタント（MCP）
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 開発者
---

# AIアシスタントをつなぐ（MCP）

**Claude、ChatGPTなどのアシスタントは、頼めば習慣を読み取り、チェックインもしてくれます**。「今朝、瞑想した」と伝えるとその習慣にチェックインし、「今週休んだ習慣はどれ？」と聞くとチェックインを読みます。どのアシスタントも、最初にHabitForgeのページを開きます。アクセスできる範囲は、そこであなたが選びます。

## 接続先のアドレス {#what-is-the-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

「**設定 → 外部アプリ**」にも、コピーのボタン付きで載っています。アシスタントにキーを貼り付けることはありません。

## アシスタントごとの手順 {#how-do-you-connect-each-assistant}

これらのアプリでは、リリースのたびにメニューの場所が変わることがあります。手順が画面と合わないときは、アプリの設定で**Connectors**を探してください。

### Claude {#claude}

1. Claudeで「**Settings → Connectors**」を開き、「**Add custom connector**」を選びます。
2. 名前をHabitForgeにして、上のアドレスを貼り付けます。
3. 「**Connect**」を押します。HabitForgeのページが開くので、アクセスできる範囲にチェックを付けて承認します。

### ChatGPT {#chatgpt}

1. ChatGPTで「**Settings → Apps and connectors**」を開き、「**Advanced**」で開発者モードをオンにします。
2. 「**Create**」を選び、名前をHabitForgeにして、上のアドレスを貼り付けます。
3. HabitForgeのページが開いたら、アクセスできる範囲にチェックを付けて承認します。

### Claude Code {#claude-code}

```bash
claude mcp add --transport http habitforge https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

続けて、Claude Codeの中で`/mcp`と入力し、**habitforge**を選んでログインします。

### Cursor {#cursor}

次の内容を`~/.cursor/mcp.json`に加えて保存し、CursorでHabitForgeの横に表示されるログインのボタンを押します。

```json
{ "mcpServers": { "habitforge": { "url": "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp" } } }
```

## 承認のページで聞かれること {#what-does-the-consent-page-ask}

アプリの名前と、承認後に戻るアドレスが表示されます。その下に、アクセスできる範囲が[アクセスキー](./authentication.md#what-do-the-scopes-mean)と同じグループで並びます。「**読み取り**」にはチェックが付いていて、「**変更**」と「**削除**」には付いていません。「自分のノートパソコンのClaude」のような名前を付けることもできます。承認するまで、何も共有されません。

## 削除のしかた {#how-are-removals-handled}

アシスタントが1度の操作で削除することはありません。習慣を削除したりチェックインを取り消したりしようとすると、アシスタントにはHabitForgeのページへのリンクが渡されます。ページには、何が消えるかがそのまま表示されます。そこであなたが削除するか、放っておけば、リクエストは10分後に自動で無効になります。

## 接続を切る {#how-do-you-disconnect-it}

「**設定 → 外部アプリ → 接続中のアプリ → 削除**」を押します。会話の途中でも、アシスタントはすぐにアクセスできなくなります。
