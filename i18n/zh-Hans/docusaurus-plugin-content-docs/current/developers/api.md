---
id: api
title: "HabitForge API：基础地址和 OpenAPI"
description: "HabitForge REST API：它的基础地址，列出每条路由和每个字段的 OpenAPI 3.1 文件，有哪些资源，怎样用游标分页，以及所有路由共用的上限和错误格式。"
slug: /developers/api
sidebar_label: API 参考
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 开发者
---

# HabitForge API

**一个用于管理你的习惯的 REST API，由同一份源代码生成的 OpenAPI 文件完整描述。**

## 基础地址是什么？ {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## 完整参考在哪里？ {#where-is-the-full-reference}

| 文件 | 地址 |
|---|---|
| OpenAPI 3.1，JSON | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| 同样内容的 Markdown 版本 | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

两者都来自 API 实际运行的代码，所以既不会列出不存在的路由，也不会遗漏存在的路由。

## 有哪些资源？ {#what-are-the-resources}

| 资源 | 包含什么 | 可以 |
|---|---|---|
| `habits` | 你的习惯：提示、惯常行为、奖赏、提醒、有安排的日子 | 列出、获取、创建、更新、删除 |
| `habit_schedules` | 一个习惯有过的每个安排；新安排从今天开始 | 列出、获取、创建 |
| `habit_pauses` | 每个习惯何时暂停、何时恢复 | 列出、获取、创建、更新 |
| `checkins` | 你将习惯标记为完成的每一天 | 列出、获取、创建、删除 |
| `settings` | 语言、一周的开始日、时区、提醒、外观 | 列出、获取、更新 |
| `notifications` | 你的通知，以及是否已读 | 列出、获取、更新 |
| `points` · `achievements` | 你获得的积分和解锁的成就 | 列出、获取 |
| `household` · `household_members` | 你的家庭和其中的成员 | 列出、获取 |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | 你的好友和他们的活动，与你的动态中显示的一致 | 列出、获取 |
| `challenges` · `challenge_members` | 你参加的挑战和参加者 | 列出、获取 |
| `habit_days` · `challenge_days` · `calendar` | 你有安排的日子和挑战日期 | 列出、获取 |

通过 API 打卡，与在“今天”页面上打卡完全一样：连续天数、绳子和积分以同样的方式变化，打卡的时间范围同样适用。

## 怎样分页？ {#how-does-pagination-work}

列表**每页 20 行**，**最多 50 行**。如果后面还有内容，该页会带有 `meta.next_cursor`；把它作为 `cursor` 发回，就能取得下一页。游标是一个书签，所以你读取期间新增的打卡不会使各行错位。

## 上限和错误呢？ {#what-about-limits-and-errors}

它们在每条路由上都一样，见[访问密钥](./authentication.md#what-are-the-rate-limits)。
