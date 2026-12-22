---
id: authentication
title: "HabitForge 访问密钥：权限范围和上限"
description: "创建 HabitForge 访问密钥，选择它可以读取、更改或删除什么，在登录后十分钟内再次查看，并了解请求频率上限、更换密钥的方法，以及错误响应的格式。"
slug: /developers/authentication
sidebar_label: 访问密钥
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 开发者
---

# 访问密钥

**访问密钥让你自己的脚本以你的身份使用 HabitForge，范围限于你勾选的内容。** 它以 `hf_pat_` 开头，放在 `Authorization` 请求头中。

## 怎样创建密钥？ {#how-do-you-make-a-key}

1. 打开**设置 → 其他应用**，选择**创建密钥**。
2. 用它将来所在的地方命名，例如*每天早上统计到我的电子表格*。
3. 逐组勾选它可以做什么。**读取**已默认勾选，**更改**和**删除**没有。
4. 选择有效期：30 天、90 天或 365 天。只能读取的密钥也可以永不过期。
5. 复制它。HabitForge 只在这一次完整显示。

## 可以再次查看密钥吗？ {#can-you-see-a-key-again}

可以，在**登录后十分钟内**。超过之后，HabitForge 会请你重新登录，然后再显示。如果开启了两步登录，还会要求输入验证码。一小时后有人发现你的笔记本电脑没有锁，也无法从屏幕上读到你的密钥。

## 各个权限范围是什么意思？ {#what-do-the-scopes-mean}

| 权限范围 | 允许密钥 |
|---|---|
| `habits:read` · `habits:write` · `habits:delete` | 查看、更改和删除你的习惯及其安排和暂停 |
| `checkins:read` · `checkins:write` · `checkins:delete` | 查看你的打卡、打卡和撤销打卡 |
| `settings:read` · `settings:write` | 查看和更改你的设置 |
| `notifications:read` · `notifications:write` | 查看你的通知，并标为已读 |
| `points:read` · `achievements:read` | 查看你的积分和已解锁的成就 |
| `household:read` · `friends:read` · `challenges:read` | 查看你的家庭、好友动态和挑战，只读 |
| `calendar:read` | 一起读取你的习惯日和挑战日期 |

## 怎样更换或移除密钥？ {#how-do-you-replace-or-remove-a-key}

**更换**会签发新密钥，并让旧密钥继续有效 24 小时，这样脚本可以不间断地切换。**移除**会立即停用密钥。

## 没有密钥的应用怎样连接？ {#how-does-an-app-connect-without-a-key}

助手或其他应用使用 [MCP 连接](./mcp.md)：它会把你带到 HabitForge 的页面，由你勾选它可以访问什么，而它绝不会看到任何密钥。

## 请求频率上限是多少？ {#what-are-the-rate-limits}

每个密钥和每个已连接的应用每分钟可以发送 **120 个请求**。你的账户还有每日总量，由方案决定，所有密钥和应用共用，所以创建更多密钥绝不会提高上限。响应头 `RateLimit-Limit`、`RateLimit-Remaining` 和 `RateLimit-Reset` 说明当前用量；超过上限时，API 返回 `429` 和 `Retry-After`。

## 错误是什么样的？ {#what-does-an-error-look-like}

```json
{ "error": { "code": "scope_required", "message": "This credential needs the habits:delete permission.", "details": { "scope": "habits:delete" }, "correlation_id": "req_…" } }
```

请根据 `code` 编写程序；`message` 是给人看的。HabitForge 自己的规则，例如方案的习惯数量上限，会返回 `409 conflict`，并在 `message` 中写明规则。如果就某个请求写信给我们，请附上 `correlation_id`。

| 状态码 | 通常表示 |
|---|---|
| `400` | 某个字段缺失或不允许 |
| `401` | 密钥缺失、已过期或已移除 |
| `403` | 密钥缺少权限范围，或需要重新登录才能查看密钥 |
| `404` | 该地址上没有属于你的内容 |
| `409` | HabitForge 的规则拒绝了更改 |
| `429` | 请求过多，请等待 `Retry-After` 指定的时间 |
