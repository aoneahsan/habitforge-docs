---
id: mcp
title: "将 AI 助手连接到 HabitForge"
description: "通过 MCP 将 AI 助手连接到 HabitForge：连接地址，Claude、ChatGPT、Claude Code 和 Cursor 的步骤，批准页面会询问什么，以及删除为什么总要由你确认。"
slug: /developers/mcp
sidebar_label: AI 助手（MCP）
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 开发者
---

# 连接 AI 助手（MCP）

**在你要求时，Claude、ChatGPT 和其他助手可以读取你的习惯，并替你打卡。** 告诉它*“我今天早上冥想了”*，它就会为这个习惯打卡；问它*“这周我漏掉了哪些习惯？”*，它会读取你的打卡。每个助手都会先把你带到 HabitForge 的页面，由你选择它可以访问什么。

## 地址是什么？ {#what-is-the-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

它也在**设置 → 其他应用**中，旁边有复制按钮。你绝不需要把密钥粘贴到助手中。

## 怎样连接各个助手？ {#how-do-you-connect-each-assistant}

这些应用会在不同版本之间调整菜单。如果某一步与你看到的不一致，请在该应用的设置中寻找 **Connectors**。

### Claude {#claude}

1. 在 Claude 中，打开 **Settings → Connectors**，选择 **Add custom connector**。
2. 命名为 HabitForge，并粘贴上面的地址。
3. 按下 **Connect**。Claude 会打开 HabitForge 的页面；勾选它可以访问的内容并批准。

### ChatGPT {#chatgpt}

1. 在 ChatGPT 中，打开 **Settings → Apps and connectors**，并在 **Advanced** 下开启开发者模式。
2. 选择 **Create**，命名为 HabitForge，并粘贴上面的地址。
3. 当 ChatGPT 打开 HabitForge 的页面时，勾选它可以访问的内容并批准。

### Claude Code {#claude-code}

```bash
claude mcp add --transport http habitforge https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

然后在 Claude Code 中输入 `/mcp`，选择 **habitforge** 进行登录。

### Cursor {#cursor}

将以下内容添加到 `~/.cursor/mcp.json` 并保存，然后按下 Cursor 在 HabitForge 旁边显示的登录按钮：

```json
{ "mcpServers": { "habitforge": { "url": "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp" } } }
```

## 批准页面会询问什么？ {#what-does-the-consent-page-ask}

它会写明应用的名称，显示之后会带你回到哪个地址，并按与[访问密钥](./authentication.md#what-do-the-scopes-mean)相同的分组列出它可以访问什么：**读取**已勾选，**更改**和**删除**没有。你可以为连接命名，例如*我笔记本电脑上的 Claude*。在你批准之前，不会共享任何内容。

## 删除怎样处理？ {#how-are-removals-handled}

助手绝不会一步完成删除。当它想删除习惯或撤销打卡时，会得到一个 HabitForge 页面的链接，页面会准确显示将要删除什么；你可以在那里删除，也可以不理会，请求会在十分钟后自行过期。

## 怎样断开连接？ {#how-do-you-disconnect-it}

**设置 → 其他应用 → 已连接的应用 → 移除。** 助手会立即失去访问权限，即使对话正在进行。
