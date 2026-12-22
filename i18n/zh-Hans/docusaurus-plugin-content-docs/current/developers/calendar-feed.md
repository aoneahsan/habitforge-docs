---
id: calendar-feed
title: "在任何日历应用中查看 HabitForge 习惯"
description: "通过只读的日历订阅，在 Google 日历、Outlook 或 Apple 日历中查看 HabitForge 的习惯日和挑战日期。订阅会自行更新，地址要像密钥一样保管，随时可以停止。"
slug: /developers/calendar-feed
sidebar_label: 日历订阅
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 开发者
---

# 日历订阅

**日历订阅把你的习惯日和挑战日期放进你平时就在看的日历中。** 它会自行更新，并且只能读取。

## 怎样订阅？ {#how-do-you-subscribe}

1. 打开**设置 → 其他应用 → 日历订阅**，选择**创建订阅**。
2. 复制它的地址。
3. 在 Google 日历中选择**其他日历 → 通过网址添加**；在 Outlook 中选择**添加日历 → 从 Web 订阅**；在 Apple 日历中选择**文件 → 新建日历订阅**。粘贴地址。

日历应用按照自己的时间表获取订阅，通常每隔几小时一次，所以更改可能要过一段时间才会出现。

## 里面有什么？ {#what-is-in-it}

每个进行中的习惯在有安排的日子，从一周前到八周后，时间为它的提醒时间；以及你参加的每个挑战的第一天和最后一天。习惯暂停期间不会出现。

## 地址需要保密吗？ {#is-the-address-a-secret}

需要。任何拿到地址的人都能读取订阅，所以请像密钥一样对待它：它带有自己的 `hf_cal_` 令牌，只能读取这一个订阅。你可以按照[十分钟规则](./authentication.md#can-you-see-a-key-again)再次查看地址。

## 怎样停止订阅？ {#how-do-you-stop-a-feed}

在“设置 → 其他应用”中**移除**它。地址会立即停止工作，日历应用会将该日历显示为空或无法访问。
