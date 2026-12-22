---
id: api
title: "HabitForge API: بنیادی پتہ اور OpenAPI فائل"
description: "HabitForge کا REST API: اس کا بنیادی پتہ، OpenAPI 3.1 کی فائل جس میں ہر راستہ اور خانہ ہے، کون سی چیزیں ملتی ہیں، صفحے کیسے چلتے ہیں، حدیں اور خرابیاں۔"
slug: /developers/api
sidebar_label: "API"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - ڈویلپرز
---

# HabitForge کا API

**آپ کی عادتوں کا ایک REST API، جس کی پوری تفصیل ایک OpenAPI فائل میں ہے، اور وہ فائل اسی سورس سے بنتی ہے۔**

## بنیادی پتہ کیا ہے؟ {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## پوری تفصیل کہاں ہے؟ {#where-is-the-full-reference}

| فائل | پتہ |
|---|---|
| OpenAPI 3.1، JSON میں | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| وہی، Markdown میں | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

دونوں اسی کوڈ سے بنتی ہیں جس پر API چلتا ہے، اس لیے ان میں نہ کوئی ایسا راستہ لکھا ہے جو نہ ہو، نہ کوئی موجود راستہ چھوٹا ہے۔

## کون کون سی چیزیں ملتی ہیں؟ {#what-are-the-resources}

| چیز | اس میں کیا ہے | کیا ہو سکتا ہے |
|---|---|---|
| `habits` | آپ کی عادتیں: اشارہ، معمول، انعام، یاد دہانی، باری کے دن | فہرست، ایک دیکھنا، بنانا، بدلنا، حذف کرنا |
| `habit_schedules` | عادت کا ہر شیڈول جو کبھی رہا، نیا آج سے شروع ہوتا ہے | فہرست، ایک دیکھنا، بنانا |
| `habit_pauses` | ہر عادت کب رکی اور کب دوبارہ شروع ہوئی | فہرست، ایک دیکھنا، بنانا، بدلنا |
| `checkins` | ہر دن جس پر عادت ہونے کا نشان لگا | فہرست، ایک دیکھنا، بنانا، حذف کرنا |
| `settings` | زبان، ہفتے کا پہلا دن، ٹائم زون، یاد دہانیاں، ظاہری شکل | فہرست، ایک دیکھنا، بدلنا |
| `notifications` | آپ کی اطلاعات، اور وہ پڑھی گئیں یا نہیں | فہرست، ایک دیکھنا، بدلنا |
| `points` · `achievements` | کیا کمایا اور کیا کھلا | فہرست، ایک دیکھنا |
| `household` · `household_members` | آپ کا گھرانہ اور اس میں کون ہے | فہرست، ایک دیکھنا |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | آپ کے دوست اور ان کی پوسٹس، تبصرے اور پسند، جیسے آپ کی فیڈ میں ہیں | فہرست، ایک دیکھنا |
| `challenges` · `challenge_members` | جن چیلنجوں میں آپ شامل ہیں، اور ان میں کون کون ہے | فہرست، ایک دیکھنا |
| `habit_days` · `challenge_days` · `calendar` | آپ کی باری کے دن اور چیلنج کی تاریخیں | فہرست، ایک دیکھنا |

API سے کیا ہوا چیک اِن ڈیش بورڈ والے چیک اِن جیسا ہی گنا جاتا ہے: لگاتار دن، رسی اور پوائنٹس اسی طرح بدلتے ہیں، اور چیک اِن کے وقت کی حد بھی وہی ہے۔

## صفحے کیسے چلتے ہیں؟ {#how-does-pagination-work}

فہرست **ایک صفحے پر 20 قطاروں** میں آتی ہے، **زیادہ سے زیادہ 50**۔ جس صفحے کے بعد اور ہو، اس میں `meta.next_cursor` ہوتا ہے۔ اگلے صفحے کے لیے اسے `cursor` میں واپس بھیجیں۔ کرسر ایک نشانی ہے، اس لیے پڑھنے کے دوران نیا چیک اِن ہو جائے تو قطاریں آگے پیچھے نہیں ہوتیں۔

## حدوں اور خرابیوں کا کیا؟ {#what-about-limits-and-errors}

یہ ہر راستے پر ایک جیسی ہیں: دیکھیں [رسائی کی کلیدیں](./authentication.md#what-are-the-rate-limits)۔
