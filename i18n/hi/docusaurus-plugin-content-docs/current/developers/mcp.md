---
id: mcp
title: "AI सहायक को HabitForge से जोड़ें"
description: "MCP से AI सहायक को HabitForge से जोड़ें: पता, Claude, ChatGPT, Claude Code और Cursor के चरण, मंज़ूरी वाला पेज, और मिटाने से पहले आपकी पुष्टि।"
slug: /developers/mcp
sidebar_label: AI सहायक (MCP)
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - डेवलपर
---

# AI सहायक जोड़ें (MCP)

**Claude, ChatGPT और दूसरे सहायक आपकी आदतें पढ़ सकते हैं और आपके कहने पर चेक-इन कर सकते हैं।** उससे कहें
*“आज सुबह ध्यान हो गया”*, और वह उस आदत का चेक-इन कर देता है; पूछें *“इस हफ़्ते कौन-सी आदतें छूटीं?”*, और वह आपके
चेक-इन पढ़ता है। हर सहायक पहले आपको HabitForge के एक पेज पर भेजता है, जहाँ आप चुनते हैं कि वह कहाँ तक पहुँचे।

## पता क्या है? {#what-is-the-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

यह **सेटिंग → दूसरे ऐप** में भी है, कॉपी बटन के साथ। सहायक में कुंजी कभी नहीं चिपकानी पड़ती।

## हर सहायक को कैसे जोड़ें? {#how-do-you-connect-each-assistant}

ये ऐप अपने मेन्यू रिलीज़ के साथ इधर-उधर करते रहते हैं। कोई चरण आपकी स्क्रीन से मेल न खाए, तो ऐप की सेटिंग में
**Connectors** खोजें।

### Claude {#claude}

1. Claude में **Settings → Connectors** खोलें और **Add custom connector** चुनें।
2. नाम HabitForge रखें और ऊपर का पता चिपकाएँ।
3. **Connect** दबाएँ। Claude HabitForge का एक पेज खोलता है; जहाँ तक पहुँच देनी है वहाँ निशान लगाएँ और मंज़ूर करें।

### ChatGPT {#chatgpt}

1. ChatGPT में **Settings → Apps and connectors** खोलें, और **Advanced** में डेवलपर मोड चालू करें।
2. **Create** चुनें, नाम HabitForge रखें और ऊपर का पता चिपकाएँ।
3. ChatGPT जब HabitForge का पेज खोले, तो जहाँ तक पहुँच देनी है वहाँ निशान लगाएँ और मंज़ूर करें।

### Claude Code {#claude-code}

```bash
claude mcp add --transport http habitforge https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

फिर Claude Code में `/mcp` लिखें और साइन इन करने के लिए **habitforge** चुनें।

### Cursor {#cursor}

इसे `~/.cursor/mcp.json` में जोड़ें, सेव करें, और Cursor में HabitForge के पास दिखने वाला साइन इन बटन दबाएँ:

```json
{ "mcpServers": { "habitforge": { "url": "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp" } } }
```

## मंज़ूरी वाला पेज क्या पूछता है? {#what-does-the-consent-page-ask}

वह ऐप का नाम बताता है, वह पता दिखाता है जहाँ ऐप आपको वापस भेजेगा, और उन्हीं समूहों में गिनाता है कि ऐप कहाँ तक पहुँच सकता है
जो [एक्सेस कुंजी](./authentication.md#what-do-the-scopes-mean) में हैं: **पढ़ना** पर निशान लगा होता है, **बदलना** और **मिटाना** पर नहीं।
उसे एक नाम भी दिया जा सकता है, जैसे *मेरे लैपटॉप का Claude*। आपके मंज़ूर करने तक कुछ साझा नहीं होता।

## हटाना कैसे होता है? {#how-are-removals-handled}

सहायक एक ही कदम में कभी कुछ नहीं मिटाता। वह कोई आदत मिटाना या चेक-इन वापस लेना चाहे, तो उसे HabitForge के एक पेज का
लिंक मिलता है, जो ठीक-ठीक दिखाता है कि क्या जाएगा। उसे आप वहीं हटाते हैं, या छोड़ देते हैं और अनुरोध दस मिनट
बाद अपने आप खत्म हो जाता है।

## इसे अलग कैसे करें? {#how-do-you-disconnect-it}

**सेटिंग → दूसरे ऐप → जुड़े हुए ऐप → हटाएँ।** सहायक की पहुँच तुरंत बंद हो जाती है, बातचीत के बीच में भी।
