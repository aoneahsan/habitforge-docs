---
id: index
title: "HabitForge 开发者：API、MCP 和 Webhook"
description: "从脚本、AI 助手、其他应用或日历中使用 HabitForge：一个 API、一种助手连接方式、带签名的 Webhook、日历订阅，以及两步登录。所有方案都可以使用，包括免费版。"
slug: /developers
sidebar_label: 概览
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 开发者
---

# HabitForge 开发者文档

**你的习惯不必只留在 HabitForge 中。** 电子表格可以每天早上统计你的打卡；告诉 Claude 你跑了步，它就能替你打卡；你自己的服务器可以在连续天数结束的那一刻收到通知。这里的一切在每个方案中都可以使用，包括免费版；每扇门只打开到你勾选的程度。

## 你需要哪一个？ {#which-one-do-you-need}

| 你想要 | 使用 |
|---|---|
| 让自己的脚本或应用读取或更改习惯 | [访问密钥](./authentication.md)和 [API](./api.md) |
| 让 Claude、ChatGPT、Claude Code 或 Cursor 处理你的习惯 | [MCP 连接](./mcp.md) |
| 有变化时通知你的服务器 | [Webhook](./webhooks.md) |
| 在 Google 日历、Outlook 或 Apple 日历中看到习惯日和挑战日期 | [日历订阅](./calendar-feed.md) |
| 开启以上功能时保障账户安全 | [两步登录](./two-step-sign-in.md) |

## 它能访问什么？ {#what-can-it-reach}

- **你的内容，全部可以：** 习惯及其安排和暂停、打卡、设置和通知。积分和成就可以读取；它们只能获得，绝不能写入。
- **共享的内容，只读：** 你所属的家庭，好友和他们在你的动态中显示的帖子，以及你参加的挑战。HabitForge 之外的任何东西都不能发帖、评论、点赞、邀请、加入或退出。
- **绝不可以：** 其他任何人的习惯、管理员看到的任何内容，以及你的付款。

## 无论使用哪种方式都成立的规则 {#what-holds-whichever-way-you-use}

- 密钥或助手以你的身份行事，不会超出你的权限。数据库会用你的账户核对每一行数据，所以连接无法访问你自己的界面上看不到的内容。
- 删除绝不会默认开启。它需要单独勾选；想删除内容的助手会先把你带到 HabitForge 进行确认。
- 每个密钥、连接和 Webhook 地址都列在**设置 → 其他应用**中，你可以立即移除。每次添加时，你都会收到邮件。

| 上限 | 免费版 | Pro | 家庭版 |
|---|---|---|---|
| 访问密钥 | 5 | 25 | 50 |
| 每天的 API 请求 | 5,000 | 50,000 | 100,000 |
| Webhook 地址 | 3 | 20 | 40 |
| 助手连接 | 3 | 10 | 25 |
| 日历订阅 | 2 | 10 | 20 |
