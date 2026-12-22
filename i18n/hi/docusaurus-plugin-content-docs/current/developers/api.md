---
id: api
title: "HabitForge API: मूल पता और OpenAPI"
description: "HabitForge का REST API: उसका मूल पता, हर रूट और फ़ील्ड बताने वाली OpenAPI 3.1 फ़ाइल, रिसोर्स, कर्सर से पेज बदलना, सीमाएँ और एरर का ढाँचा।"
slug: /developers/api
sidebar_label: API संदर्भ
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - डेवलपर
---

# HabitForge API

**आपकी आदतों के लिए एक REST API, जिसका पूरा ब्योरा उसी स्रोत से बनी OpenAPI फ़ाइल में है।**

## मूल पता क्या है? {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## पूरा संदर्भ कहाँ है? {#where-is-the-full-reference}

| फ़ाइल | पता |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| वही, Markdown में | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

दोनों उसी कोड से बनती हैं जिसे API चलाता है। इसलिए न इनमें कोई ऐसा रूट है जो हो ही नहीं, न कोई मौजूद रूट छूटा है।

## रिसोर्स कौन-से हैं? {#what-are-the-resources}

| रिसोर्स | इसमें क्या है | क्या हो सकता है |
|---|---|---|
| `habits` | आपकी आदतें: संकेत, दिनचर्या, इनाम, रिमाइंडर, तय दिन | सूची, एक पढ़ना, बनाना, बदलना, मिटाना |
| `habit_schedules` | किसी आदत के दिन अब तक जैसे-जैसे तय हुए; नया आज से लागू होता है | सूची, एक पढ़ना, बनाना |
| `habit_pauses` | हर आदत कब रोकी और कब फिर शुरू की गई | सूची, एक पढ़ना, बनाना, बदलना |
| `checkins` | हर वह दिन जब आदत पूरी दर्ज हुई | सूची, एक पढ़ना, बनाना, मिटाना |
| `settings` | भाषा, हफ़्ते की शुरुआत, टाइम ज़ोन, रिमाइंडर, रूप-रंग | सूची, एक पढ़ना, बदलना |
| `notifications` | आपकी सूचनाएँ, और वे पढ़ी गईं या नहीं | सूची, एक पढ़ना, बदलना |
| `points` · `achievements` | आपने क्या कमाया और क्या खोला | सूची, एक पढ़ना |
| `household` · `household_members` | आपका परिवार और उसमें कौन है | सूची, एक पढ़ना |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | आपके मित्र और उनकी गतिविधि, जैसी आपके फ़ीड में दिखती है | सूची, एक पढ़ना |
| `challenges` · `challenge_members` | वे चुनौतियाँ जिनमें आप जुड़े, और उनमें कौन है | सूची, एक पढ़ना |
| `habit_days` · `challenge_days` · `calendar` | आपके तय दिन और चुनौतियों की तारीखें | सूची, एक पढ़ना |

API से किया चेक-इन ठीक वैसे ही गिना जाता है जैसे डैशबोर्ड से किया हुआ: लगातार दिन, रस्सी और
अंक उसी तरह बदलते हैं, और चेक-इन की समय-सीमा भी वही है।

## पेज कैसे बदलते हैं? {#how-does-pagination-work}

सूची में **एक पेज पर 20 पंक्तियाँ** आती हैं, **ज़्यादा से ज़्यादा 50**। जिस पेज के बाद और पंक्तियाँ हों, उसमें `meta.next_cursor` होता है; अगले
पेज के लिए उसे `cursor` के रूप में वापस भेजें। कर्सर किताब में लगे निशान जैसा है, इसलिए पढ़ते समय हुआ कोई चेक-इन
पंक्तियों को नहीं खिसकाता।

## सीमाएँ और एरर? {#what-about-limits-and-errors}

वे हर रूट पर एक जैसे हैं: देखें [एक्सेस कुंजियाँ](./authentication.md#what-are-the-rate-limits)।
