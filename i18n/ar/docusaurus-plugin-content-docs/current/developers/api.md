---
id: api
title: "واجهة HabitForge: العنوان الأساسي وOpenAPI"
description: "واجهة REST في HabitForge: العنوان الأساسي، وملف OpenAPI 3.1 بكل المسارات والحقول، والموارد، والقراءة صفحة بعد صفحة بالمؤشر، والحدود، وشكل الأخطاء."
slug: /developers/api
sidebar_label: "مرجع API"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - المطوّرون
---

# واجهة API في HabitForge

**واجهة REST واحدة لعاداتك، يصفها كاملة ملف OpenAPI يُبنى من المصدر نفسه.**

## ما العنوان الأساسي؟ {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## أين المرجع الكامل؟ {#where-is-the-full-reference}

| الملف | العنوان |
|---|---|
| OpenAPI 3.1 بصيغة JSON | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| المحتوى نفسه بصيغة Markdown | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

كلاهما ناتج من الشفرة التي تعمل بها الواجهة، فلا يذكران مسارًا غير موجود ولا يغفلان مسارًا موجودًا.

## ما الموارد المتاحة؟ {#what-are-the-resources}

| المورد | ما فيه | المسموح |
|---|---|---|
| `habits` | عاداتك: الإشارة والروتين والمكافأة والتذكير وأيام الاستحقاق | سرد، قراءة، إنشاء، تغيير، حذف |
| `habit_schedules` | كل جدول كان للعادة؛ والجديد يبدأ اليوم | سرد، قراءة، إنشاء |
| `habit_pauses` | متى أُوقفت كل عادة ومتى استؤنفت | سرد، قراءة، إنشاء، تغيير |
| `checkins` | كل يوم سُجّل فيه إنجاز عادة | سرد، قراءة، إنشاء، حذف |
| `settings` | اللغة وبداية الأسبوع والمنطقة الزمنية والتذكيرات والمظهر | سرد، قراءة، تغيير |
| `notifications` | إشعاراتك وهل قُرئت | سرد، قراءة، تغيير |
| `points` · `achievements` | ما كسبته وما فتحته | سرد، قراءة |
| `household` · `household_members` | أسرتك ومن فيها | سرد، قراءة |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | أصدقاؤك ونشاطهم كما يظهر لك | سرد، قراءة |
| `challenges` · `challenge_members` | التحديات التي انضممت إليها والمشاركون فيها | سرد، قراءة |
| `habit_days` · `challenge_days` · `calendar` | أيام الاستحقاق ومواعيد التحديات | سرد، قراءة |

التسجيل عبر API يُحسب تمامًا كالتسجيل من صفحة «اليوم»: تتغيّر السلسلة والحبل والنقاط بالطريقة نفسها، والمدة المسموح بالتسجيل فيها واحدة.

## كيف تُقرأ القوائم صفحة بعد صفحة؟ {#how-does-pagination-work}

تأتي القوائم **20 سطرًا في الصفحة**، و**50** على الأكثر. وإذا بقي شيء بعد الصفحة حملت `meta.next_cursor`؛ أعد إرساله باسم `cursor` لتحصل على التالية. والمؤشر علامة موضع، فلا يزيح الأسطرَ تسجيلٌ يحدث أثناء القراءة.

## ماذا عن الحدود والأخطاء؟ {#what-about-limits-and-errors}

هي واحدة في كل المسارات: انظر [مفاتيح الوصول](./authentication.md#what-are-the-rate-limits).
