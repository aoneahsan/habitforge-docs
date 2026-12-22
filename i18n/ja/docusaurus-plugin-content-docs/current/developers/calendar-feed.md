---
id: calendar-feed
title: "習慣の予定をカレンダーアプリで見る"
description: "Google Calendar、Outlook、Apple Calendarで、習慣の日とチャレンジの日付を購読できます。読み取り専用で、いつでも止められます。"
slug: /developers/calendar-feed
sidebar_label: カレンダー購読
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - 開発者
---

# カレンダー購読

**カレンダー購読を使うと、ふだん見ているカレンダーに、習慣の日とチャレンジの日付が表示されます**。自動で更新され、カレンダー側から変更することはできません。

## 購読する {#how-do-you-subscribe}

1. 「**設定 → 外部アプリ → カレンダー購読**」を開き、「**購読用アドレスを作る**」を選びます。
2. アドレスをコピーします。
3. カレンダーアプリに貼り付けます。Google Calendarは「**Other calendars → From URL**」、Outlookは「**Add calendar → Subscribe from web**」、Apple Calendarは「**File → New Calendar Subscription**」です。

カレンダーアプリは、それぞれの間隔で読み込みます。数時間ごとのことが多いので、変更が表示されるまで時間がかかる場合があります。

## 表示されるもの {#what-is-in-it}

実行中の習慣が、1週間前から8週間先までの予定の日に、リマインダーの時刻で表示されます。参加しているチャレンジは、最初の日と最後の日が表示されます。一時停止中の習慣は、その間は表示されません。

## アドレスは秘密にする {#is-the-address-a-secret}

アドレスを知っている人は誰でも読めるので、キーと同じように扱ってください。アドレスには専用の`hf_cal_`トークンが入っていて、読めるのはこの購読だけです。[10分のルール](./authentication.md#can-you-see-a-key-again)で、もう一度見ることができます。

## 購読を止める {#how-do-you-stop-a-feed}

「設定 → 外部アプリ」で「**削除**」を押します。アドレスはすぐに使えなくなり、カレンダーアプリでは、空か、接続できないカレンダーとして表示されます。
