---
id: two-step-sign-in
title: "为 HabitForge 开启两步登录"
description: "用身份验证器应用为 HabitForge 开启两步登录：恢复码的用途，怎样让一个浏览器记住 30 天，还有哪些操作会要求验证码，以及手机丢失时应该怎样做。"
slug: /developers/two-step-sign-in
sidebar_label: 两步登录
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 开发者
---

# 两步登录

**两步登录在 Google 之后，再要求输入手机上的六位验证码**，所以仅凭被盗的 Google 会话，不足以打开你的习惯、密钥或已连接的应用。

## 怎样开启？ {#how-do-you-turn-it-on}

1. 打开**设置 → 安全**，选择**开启两步登录**。
2. 用身份验证器应用（Google Authenticator、1Password、Authy 或任何 TOTP 应用）扫描二维码，或输入显示的密钥。
3. 输入应用给出的六位数字。
4. 保存十个恢复码，然后勾选你已经保存。

## 恢复码有什么用？ {#what-are-recovery-codes-for}

每个恢复码可以让你在没有手机时登录一次。HabitForge 在你开启两步登录时显示它们，之后绝不再显示；**生成新的恢复码**会替换整组。请把它们保存在手机以外的地方，例如密码管理器。每使用一个，你都会收到邮件，这样如果不是你本人，你就会知道。

## “在这个浏览器上记住 30 天”有什么作用？ {#what-does-remember-this-browser-do}

在输入验证码的页面上，可以勾选**在这个浏览器上记住 30 天**。除非你勾选，否则不会开启。在这一个月内，这个浏览器不再要求验证码，但每次仍然需要 Google。记住的浏览器绝不适用于再次显示密钥或打开管理页面，这些始终需要新的验证码。**设置 → 安全**列出你记住的浏览器，**忘记**会立即结束其中一个。

## 还有哪些地方会要求验证码？ {#where-else-does-it-ask-for-a-code}

在 HabitForge 再次显示访问密钥、Webhook 密钥或订阅地址之前，以及你批准助手时。只能读取的助手，在你记住的浏览器上不需要验证码；可以更改或删除内容的助手则始终需要。

## 手机和恢复码都丢了？ {#lost-your-phone-and-your-codes}

请从[帮助](https://habitforge.aoneahsan.com/help)页面写信给我们。支持人员会先核实是你本人，再关闭两步登录，并给你一个以 `HF-` 开头的参考编号；完成后 HabitForge 会发送邮件，你就可以在新手机上重新设置。

## 管理员必须使用吗？ {#do-admins-have-to-use-it}

必须。HabitForge 自己的团队如果没有在同一次登录中输入验证码，就无法打开管理页面。
