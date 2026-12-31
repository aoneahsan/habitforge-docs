---
id: webhooks
title: "HabitForge کے ویب ہُک: واقعات اور دستخط"
description: "عادت، چیک اِن، روکنے یا کامیابی میں کچھ بدلے تو HabitForge آپ کے سرور کو بتائے: واقعات، Standard Webhooks کے دستخط، دوبارہ کوششیں، اور آزمانے کا طریقہ۔"
slug: /developers/webhooks
sidebar_label: "ویب ہُک"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - ڈویلپرز
---

# ویب ہُک

**آپ کے اکاؤنٹ میں کچھ بدلے تو HabitForge آپ کے سرور کو بتاتا ہے، دستخط کے ساتھ، تاکہ سرور جانچ سکے کہ پیغام ہماری طرف سے ہے۔** **سیٹنگز ← دوسری ایپس ← ویب ہُک** میں ایک پتہ شامل کریں، اس کے واقعات چنیں، اور ہر درخواست پر دستخط جانچیں۔

## کون سے واقعات ہیں؟ {#which-events-are-there}

ویب ہُک آپ کے اپنے اکاؤنٹ کے ہیں۔ جو چیز مشترکہ ہے (گھرانہ، دوست، چیلنج)، اس کا کوئی ویب ہُک نہیں جاتا۔

| واقعہ | کب بھیجا جاتا ہے |
|---|---|
| `habit.created` · `habit.updated` · `habit.deleted` | عادت بنے، بدلے یا حذف ہو |
| `habit.paused` · `habit.resumed` | عادت روکی جائے یا دوبارہ شروع ہو |
| `completion.created` · `completion.deleted` | چیک اِن ہو، یا واپس لیا جائے |
| `achievement.unlocked` | کوئی کامیابی کھلے |
| `webhook.test` | آپ آزمائشی واقعہ بھیجیں |

ہر پیغام میں وہی خانے ہوتے ہیں جو API اس اندراج کے لیے دیتا ہے، زیادہ نہیں۔ وہ [OpenAPI فائل](./api.md#where-is-the-full-reference) میں لکھے ہیں۔

## کون سے پتے لیے جاتے ہیں؟ {#which-addresses-are-accepted}

- صرف `https://`، پورٹ 443 یا 8443 پر۔
- نجی یا مقامی پتہ کبھی نہیں: `localhost`، `127.0.0.1`، `10.x.x.x`، `192.168.x.x`، link-local پتے یا کلاؤڈ کے metadata پتے۔ جو ہوسٹ نام ان میں سے کسی پر پہنچے، اس سے بھی انکار ہوتا ہے، شامل کرتے وقت بھی اور بھیجتے وقت بھی۔

## درخواست میں کیا ہوتا ہے؟ {#what-does-a-request-carry}

HabitForge، <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a> پر چلتا ہے۔ ہر درخواست میں `webhook-id` ہوتا ہے (ہر دوبارہ کوشش پر وہی: اس سے دہرایا ہوا پیغام پہچان کر چھوڑ دیں)، `webhook-timestamp` (1970 سے اب تک کے سیکنڈ) اور `webhook-signature` (`v1,` اور base64 میں HMAC-SHA256، خفیہ کلید بدلنے کے دوران ایک سے زیادہ)۔

دستخط کی خفیہ کلید `whsec_` سے شروع ہوتی ہے۔ اسے رسائی کی کلید والے ہی [دس منٹ کے اصول](./authentication.md#can-you-see-a-key-again) پر دوبارہ دیکھا جا سکتا ہے۔ بدلنے پر 24 گھنٹے تک دونوں خفیہ کلیدوں سے دستخط ہوتے ہیں۔

## درخواست کیسے جانچیں؟ {#how-do-you-check-a-request}

پڑھنے سے پہلے جانچیں، ٹھیک انہی bytes پر جو آپ تک پہنچے۔

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.HABITFORGE_WEBHOOK_SECRET); // whsec_… والی کلید

app.post('/hooks/habitforge', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // غلط دستخط یا پرانے وقت پر خرابی دیتا ہے
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // جواب فوراً دیں، کام بعد میں کریں
  res.sendStatus(200);
});
```

کسی اور زبان میں: خفیہ کلید میں `whsec_` کے بعد والے حصے کو base64 سے کھولیں، `webhook-id + "." + webhook-timestamp + "." + raw body` پر HMAC-SHA256 سے دستخط کریں، اسے base64 میں لکھیں، ہر `v1,` والی قدر سے برابر وقت میں (constant time) ملائیں، اور جو وقت ابھی سے 300 سیکنڈ سے زیادہ دور ہو اس سے انکار کر دیں۔

## آپ کا سرور جواب نہ دے تو؟ {#what-if-your-server-does-not-answer}

کوئی بھی `2xx` پہنچا ہوا گنا جاتا ہے۔ باقی سب ناکام کوشش ہے، جو فوراً دہرائی جاتی ہے، پھر 5 سیکنڈ، 5 منٹ، 30 منٹ، 2 گھنٹے، 5 گھنٹے، 10 گھنٹے اور 10 گھنٹے بعد۔ جو ترسیل آٹھوں بار ناکام ہو، وہ لاگ میں رہتی ہے، پھر بھیجے جانے کو تیار۔

پتہ صرف دو باتوں پر بند ہوتا ہے: **`410 Gone`** پر (فوراً، اور کوئی پتہ ختم کرنا ہو تو یہی جواب دیں)، یا **5 دن کی مسلسل ناکامی** پر جس میں ایک بھی ترسیل نہ پہنچے۔ ایسا ہو تو HabitForge آپ کو آخری خرابی ای میل کرتا ہے۔

## آزمائیں، پھر بھیجیں اور روکیں کیسے؟ {#how-do-you-test-replay-and-pause}

**آزمائشی واقعہ بھیجیں** اسی وقت `webhook.test` بھیجتا ہے۔ **ترسیل** میں ہر کوشش لکھی ہوتی ہے، اس کی حالت، جواب کے کوڈ اور اگلی کوشش کے وقت کے ساتھ۔ **پھر بھیجیں** اسی `webhook-id` کے ساتھ ترسیل دہراتا ہے۔ **روکیں** سے بھیجنا رک جاتا ہے، جب تک آپ دوبارہ شروع نہ کریں۔
