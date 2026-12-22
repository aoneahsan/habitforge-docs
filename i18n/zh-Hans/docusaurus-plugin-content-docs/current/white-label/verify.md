---
id: verify
title: 查证 HabitForge 授权
description: "每份获得授权的 HabitForge 副本都提供授权文件。可以用密钥或副本所在的域名查证授权，并了解查证结果会显示什么；它绝不显示邮箱地址或价格。"
sidebar_label: 查证授权
last_update:
  date: 2026-11-13
  author: Ahsan Mahmood
topics:
  - 白标
keywords:
  - 查证 habitforge 授权
  - 授权密钥查询
---

# 查证授权

**任何人都可以查证一份 HabitForge 副本是否获得授权。** 打开[查证页面](https://habitforge.aoneahsan.com/verify-license)，粘贴授权密钥或副本所在的域名。答案来自我们的授权服务，绝不来自副本本身。

## 授权文件 {#the-licence-file}

每份获得授权的副本都在以下地址提供一个小文件：

```text
https://<the copy's domain>/.well-known/habitforge-white-label-license.json
```

它写明产品、授权密钥、被授权方和域名，并直接链接到已填好密钥的查证页面。证书以 PDF 的形式放在旁边。

## 查证结果显示什么 {#what-the-check-shows}

被授权方的名称、平台、域名和日期：何时签发，以及更新到什么时候。它绝不显示邮箱地址或价格。

| 结果 | 含义 |
| --- | --- |
| 授权有效 | 密钥真实，授权正在生效 |
| 已签发，尚未设置 | 已付款，副本仍在设置中 |
| 已撤销 | 因超出条款使用，授权已终止 |
| 授权真实有效，但不适用于这个域名 | 文件中的密钥有效，但不包含该域名 |
| 这个域名上没有授权文件 | 该域名没有提供授权文件 |
