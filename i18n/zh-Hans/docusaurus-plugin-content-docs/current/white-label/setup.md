---
id: setup
title: 设置你的 HabitForge 白标副本
description: "从为 HabitForge 白标授权付款，到副本在你自己的域名上线的各个步骤：确认转账、提供品牌资料、部署副本、发布 Android 应用，以及让任何人都能查证授权。"
sidebar_label: 设置你的副本
last_update:
  date: 2026-11-14
  author: Ahsan Mahmood
topics:
  - 白标
keywords:
  - 白标设置
  - 自定义域名习惯应用
---

# 设置你的副本

**在我们确认付款之前，不会进行任何设置。** 你通过银行转账支付到我们的 Wise 账户，并在付款页面提交转账编号。我们确认后签发授权，密钥和证书会发送到你下单时填写的邮箱。付款后到达的页面只读取一次订单，以邮件为准。

## 1. 你的品牌 {#1-your-brand}

我们会索取还缺少的内容：你想使用的域名、标志（最好是 SVG）、配色，以及成员们熟悉的名称。可以使用你已经拥有的域名，并添加我们发给你的 DNS 记录。

## 2. 你的副本上线 {#2-your-copy-goes-live}

我们在该域名上部署 HabitForge，每个界面、它发送的邮件和应用图标上都有你的名称。副本会在 `/.well-known/habitforge-white-label-license.json` 提供授权文件，旁边还有一份证书。

## 3. Android 应用，如果你购买了移动平台 {#3-the-android-app-if-you-licensed-mobile}

我们以你的名称和图标构建 Android 应用。它通过以你名义开设的 Google Play 开发者账户发布，所以商店页面、评价和商店费用都属于你。

## 4. 任何人都可以查证 {#4-anyone-can-check-it}

从授权生效之日起，就能在[查证页面](./verify.md)上查到它的密钥。
