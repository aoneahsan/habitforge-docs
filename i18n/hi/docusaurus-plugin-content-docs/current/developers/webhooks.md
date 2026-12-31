---
id: webhooks
title: "HabitForge वेबहुक: इवेंट और हस्ताक्षर"
description: "आदत, चेक-इन, रोकना या उपलब्धि बदलने पर HabitForge आपके सर्वर को खबर दे: इवेंट, Standard Webhooks वाले हस्ताक्षर, दोबारा कोशिश और परीक्षण का तरीका।"
slug: /developers/webhooks
sidebar_label: वेबहुक
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - डेवलपर
---

# वेबहुक

**आपके खाते में कुछ बदलने पर HabitForge आपके सर्वर को बताता है, हस्ताक्षर के साथ, ताकि आपका सर्वर जाँच सके कि संदेश
हमारा ही है।** **सेटिंग → दूसरे ऐप → वेबहुक** में पता जोड़ें, उसके इवेंट चुनें, और हर अनुरोध पर हस्ताक्षर
जाँचें।

## कौन-से इवेंट हैं? {#which-events-are-there}

वेबहुक आपके अपने खाते के लिए हैं। साझा चीज़ों (परिवार, मित्र, चुनौतियाँ) से कोई वेबहुक नहीं जाता।

| इवेंट | कब भेजा जाता है |
|---|---|
| `habit.created` · `habit.updated` · `habit.deleted` | आप आदत जोड़ें, बदलें या मिटाएँ |
| `habit.paused` · `habit.resumed` | आप आदत रोकें, या वह फिर शुरू हो |
| `completion.created` · `completion.deleted` | आप चेक-इन करें, या उसे वापस लें |
| `achievement.unlocked` | आपकी कोई उपलब्धि खुले |
| `webhook.test` | आप परीक्षण इवेंट भेजें |

हर संदेश में वही फ़ील्ड होती हैं जो API उस रिकॉर्ड के लिए लौटाता है, उससे ज़्यादा नहीं।
[OpenAPI फ़ाइल](./api.md#where-is-the-full-reference) में उनकी सूची है।

## कौन-से पते माने जाते हैं? {#which-addresses-are-accepted}

- सिर्फ़ `https://`, पोर्ट 443 या 8443 पर।
- निजी या लोकल पता कभी नहीं: `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, लिंक-लोकल पते या
  क्लाउड मेटाडेटा के पते। जो होस्ट नाम इनमें से किसी तक पहुँचाए, वह भी नहीं माना जाता, जोड़ते समय भी और भेजते समय भी।

## अनुरोध में क्या होता है? {#what-does-a-request-carry}

HabitForge <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a> पर चलता है। हर अनुरोध में `webhook-id` होता है (हर
दोबारा कोशिश में वही: दोहराए संदेश को छोड़ने के लिए इसे इस्तेमाल करें), `webhook-timestamp` (1970 से गिने सेकंड) और
`webhook-signature` (`v1,` और base64 में HMAC-SHA256; सीक्रेट बदलते समय एक से ज़्यादा)।

हस्ताक्षर का सीक्रेट `whsec_` से शुरू होता है। उसे फिर से देखने पर कुंजी वाला ही
[दस मिनट का नियम](./authentication.md#can-you-see-a-key-again) लागू होता है। सीक्रेट बदलने पर 24 घंटे तक
दोनों से हस्ताक्षर होते हैं।

## अनुरोध कैसे जाँचें? {#how-do-you-check-a-request}

पार्स करने से पहले जाँचें, ठीक उन्हीं बाइट पर जो आपको मिलीं।

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.HABITFORGE_WEBHOOK_SECRET); // whsec_… वाला मान

app.post('/hooks/habitforge', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // गलत हस्ताक्षर या पुराने समय पर throw करता है
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // जवाब तुरंत दें, काम बाद में करें
  res.sendStatus(200);
});
```

किसी और भाषा में: `whsec_` के बाद का सीक्रेट base64 से डिकोड करें, `webhook-id + "." + webhook-timestamp + "." + raw body`
पर HMAC-SHA256 से हस्ताक्षर करें, उसे base64 में बदलें, हर `v1,` मान से बराबर समय वाली (constant time) तुलना करें, और
अभी से 300 सेकंड से ज़्यादा दूर का समय न मानें।

## आपका सर्वर जवाब न दे तो? {#what-if-your-server-does-not-answer}

कोई भी `2xx` पहुँचा हुआ माना जाता है। बाकी सब नाकाम कोशिश है, जो तुरंत दोहराई जाती है, फिर 5 सेकंड, 5
मिनट, 30 मिनट, 2 घंटे, 5 घंटे, 10 घंटे और 10 घंटे बाद। आठों कोशिशें नाकाम हों, तो संदेश सूची में रहता है,
फिर भेजे जाने को तैयार।

पता सिर्फ़ दो तरह से बंद होता है: **`410 Gone`** से (तुरंत; पता छोड़ते समय यही जवाब दें), या **5
दिन की नाकामी** से, जिसमें एक भी संदेश न पहुँचा हो। तब HabitForge आपको आखिरी एरर ईमेल करता है।

## परखना, दोहराना और रोकना कैसे हो? {#how-do-you-test-replay-and-pause}

**परीक्षण इवेंट भेजें** उसी समय `webhook.test` भेजता है। **भेजे गए संदेश** हर कोशिश दिखाता है, उसकी स्थिति,
जवाब के कोड और अगली कोशिश के समय के साथ। **फिर भेजें** उसी `webhook-id` से संदेश दोहराता है।
**रोकें** आपके फिर शुरू करने तक भेजना बंद रखता है।
