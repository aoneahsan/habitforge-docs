---
id: webhooks
title: "رسائل webhooks: الأحداث والتوقيعات"
description: "يخبر HabitForge خادمك حين تتغيّر عادة أو تسجيل أو إيقاف مؤقت أو إنجاز: الأحداث، والتوقيع بمعيار Standard Webhooks، وإعادة المحاولة، وتجربة الإرسال."
slug: /developers/webhooks
sidebar_label: "Webhooks"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - المطوّرون
---

# Webhooks

**يخبر HabitForge خادمك حين يتغيّر شيء في حسابك، ويوقّع الرسالة ليتأكد خادمك أنها منا.** أضف عنوانًا من **«الإعدادات ← التطبيقات الأخرى ← Webhooks»**، واختر الأحداث، وتحقق من التوقيع في كل طلب.

## ما الأحداث المتاحة؟ {#which-events-are-there}

تخص webhooks حسابك وحده. والمشترك (الأسرة والأصدقاء والتحديات) لا يرسلها.

| الحدث | متى يُرسل |
|---|---|
| `habit.created` · `habit.updated` · `habit.deleted` | حين تضيف عادة أو تغيّرها أو تحذفها |
| `habit.paused` · `habit.resumed` | حين توقف عادة مؤقتًا، أو حين تُستأنف |
| `completion.created` · `completion.deleted` | حين تسجّل إنجازك أو تتراجع عنه |
| `achievement.unlocked` | حين تفتح إنجازًا |
| `webhook.test` | حين ترسل حدثًا تجريبيًا |

في كل رسالة الحقول نفسها التي تعيدها API لذلك السجل، ولا شيء زائد. وهي مذكورة في [ملف OpenAPI](./api.md#where-is-the-full-reference).

## ما العناوين المقبولة؟ {#which-addresses-are-accepted}

- `https://` فقط، على المنفذ 443 أو 8443.
- لا يُقبل أبدًا عنوان خاص أو محلي: `localhost` و`127.0.0.1` و`10.x.x.x` و`192.168.x.x` وعناوين link-local وعناوين بيانات السحابة الوصفية. والاسم الذي يشير إلى أحدها يُرفض أيضًا، عند الإضافة وعند الإرسال.

## ما الذي يحمله الطلب؟ {#what-does-a-request-carry}

يتبع HabitForge معيار <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>. في كل طلب `webhook-id` (واحد في كل المحاولات، فاستبعد به الطلب المكرر)، و`webhook-timestamp` (الثواني منذ 1970)، و`webhook-signature` (وهو `v1,` ثم HMAC-SHA256 بترميز base64، ويكون أكثر من واحد أثناء تغيير السر).

يبدأ سر التوقيع بـ `whsec_`. ويمكنك رؤيته مرة أخرى وفق [قاعدة الدقائق العشر](./authentication.md#can-you-see-a-key-again) نفسها التي للمفتاح. وبعد تغيير السر تُوقَّع الطلبات بالسرّين معًا مدة 24 ساعة.

## كيف تتحقق من طلب؟ {#how-do-you-check-a-request}

تحقق قبل التحليل، ومن البايتات نفسها التي وصلت.

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.HABITFORGE_WEBHOOK_SECRET); // القيمة whsec_…

app.post('/hooks/habitforge', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // خطأ إذا كان التوقيع غير صحيح أو الوقت قديمًا
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // أجب بسرعة، وأدِّ العمل بعد ذلك
  res.sendStatus(200);
});
```

في أي لغة أخرى: فك ترميز base64 للجزء الذي بعد `whsec_` من السر، ووقّع `webhook-id + "." + webhook-timestamp + "." + raw body` بـ HMAC-SHA256، ورمّز الناتج بـ base64، وقارنه بكل قيمة `v1,` في زمن ثابت، وارفض أي وقت يبعد عن الآن أكثر من 300 ثانية.

## ماذا لو لم يجب خادمك؟ {#what-if-your-server-does-not-answer}

كل جواب `2xx` يُعد تسليمًا. وكل ما عداه محاولة فاشلة تُعاد فورًا، ثم بعد 5 ثوانٍ، ثم 5 دقائق، ثم 30 دقيقة، ثم ساعتين، ثم 5 ساعات، ثم 10 ساعات، ثم 10 ساعات. وإذا فشلت المحاولات الثماني كلها بقيت الرسالة في السجل، ويمكنك إرسالها من جديد.

لا يُوقف العنوان إلا بجواب **`410 Gone`** (فورًا؛ أجب به حين تستغني عن العنوان) أو بعد **5 أيام من الفشل** دون تسليم واحد. وحين يحدث ذلك يرسل إليك HabitForge بريدًا فيه آخر خطأ.

## كيف تجرّب وتعيد الإرسال وتوقف؟ {#how-do-you-test-replay-and-pause}

يرسل زر **«إرسال حدث تجريبي»** الحدث `webhook.test` فورًا. وتعرض قائمة **«الرسائل المرسلة»** كل محاولة: حالتها، ورمز الجواب، ووقت المحاولة التالية. ويكرر زر **«إعادة الإرسال»** الرسالة بـ `webhook-id` نفسه. ويوقف زر **«إيقاف مؤقت»** الإرسال حتى تستأنفه.
