---
id: mcp
title: "AI اسسٹنٹ کو HabitForge سے جوڑیں"
description: "AI اسسٹنٹ کو MCP سے HabitForge کے ساتھ جوڑیں: پتہ، Claude، ChatGPT، Claude Code اور Cursor کے قدم، منظوری کا صفحہ، اور حذف کرنے سے پہلے آپ کی تصدیق۔"
slug: /developers/mcp
sidebar_label: "AI اسسٹنٹ (MCP)"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - ڈویلپرز
---

# AI اسسٹنٹ جوڑیں (MCP)

**Claude، ChatGPT اور دوسرے اسسٹنٹ آپ کی عادتیں پڑھ سکتے ہیں، اور آپ کے کہنے پر چیک اِن کر سکتے ہیں۔** اسے کہیں “آج صبح مراقبہ ہو گیا” تو وہ چیک اِن کر دیتا ہے۔ پوچھیں “اس ہفتے کون سی عادتیں چھوٹیں؟” تو وہ آپ کے چیک اِن پڑھتا ہے۔ ہر اسسٹنٹ پہلے آپ کو HabitForge کے ایک صفحے پر بھیجتا ہے، جہاں چنا جاتا ہے کہ وہ کہاں تک پہنچے۔

## پتہ کیا ہے؟ {#what-is-the-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

یہ **سیٹنگز ← دوسری ایپس** میں بھی ہے، کاپی کرنے والے بٹن کے ساتھ۔ اسسٹنٹ میں کلید کبھی چسپاں نہیں کرنی ہوتی۔

## ہر اسسٹنٹ کو کیسے جوڑیں؟ {#how-do-you-connect-each-assistant}

ان ایپس کے مینو ہر ریلیز میں ادھر ادھر ہوتے رہتے ہیں۔ کوئی قدم اس سے نہ ملے جو سامنے ہے، تو ایپ کی سیٹنگز میں **Connectors** ڈھونڈیں۔

### Claude {#claude}

1. Claude میں **Settings → Connectors** کھولیں اور **Add custom connector** چنیں۔
2. اس کا نام HabitForge رکھیں اور اوپر والا پتہ چسپاں کریں۔
3. **Connect** دبائیں۔ Claude، HabitForge کا ایک صفحہ کھولتا ہے۔ نشان لگائیں کہ وہ کہاں تک پہنچے، اور منظور کریں۔

### ChatGPT {#chatgpt}

1. ChatGPT میں **Settings → Apps and connectors** کھولیں، اور **Advanced** میں developer mode آن کریں۔
2. **Create** چنیں، نام HabitForge رکھیں اور اوپر والا پتہ چسپاں کریں۔
3. جب ChatGPT، HabitForge کا صفحہ کھولے تو نشان لگائیں کہ وہ کہاں تک پہنچے، اور منظور کریں۔

### Claude Code {#claude-code}

```bash
claude mcp add --transport http habitforge https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

پھر Claude Code کے اندر `/mcp` لکھیں اور سائن اِن کے لیے **habitforge** چنیں۔

### Cursor {#cursor}

یہ `~/.cursor/mcp.json` میں لکھیں، محفوظ کریں، اور سائن اِن کا وہ بٹن دبائیں جو Cursor، HabitForge کے ساتھ دکھاتا ہے:

```json
{ "mcpServers": { "habitforge": { "url": "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp" } } }
```

## منظوری کا صفحہ کیا پوچھتا ہے؟ {#what-does-the-consent-page-ask}

وہ ایپ کا نام بتاتا ہے، وہ پتہ دکھاتا ہے جہاں آپ کو واپس بھیجا جائے گا، اور لکھتا ہے کہ وہ کہاں تک پہنچ سکتی ہے، انہی گروہوں میں جو [رسائی کی کلید](./authentication.md#what-do-the-scopes-mean) کے ہیں: **پڑھنا** پر نشان، **بدلنا** اور **حذف کرنا** پر نہیں۔ اسے کوئی نام بھی دیا جا سکتا ہے، مثلاً “میرے لیپ ٹاپ والا Claude”۔ آپ کی منظوری تک کچھ نہیں دیا جاتا۔

## حذف کرنے کا کام کیسے ہوتا ہے؟ {#how-are-removals-handled}

اسسٹنٹ ایک قدم میں کبھی حذف نہیں کرتا۔ جب وہ عادت حذف کرنا یا چیک اِن واپس لینا چاہے، تو اسے HabitForge کے ایک صفحے کا لنک ملتا ہے جس پر لکھا ہوتا ہے کہ ٹھیک ٹھیک کیا جائے گا۔ حذف کرنا ہو تو وہیں سے کریں، یا رہنے دیں، درخواست دس منٹ بعد خود ختم ہو جاتی ہے۔

## کنکشن کیسے ختم کریں؟ {#how-do-you-disconnect-it}

**سیٹنگز ← دوسری ایپس ← جڑی ہوئی ایپس ← ہٹائیں۔** اسسٹنٹ فوراً کٹ جاتا ہے، چاہے بات بیچ میں ہو۔
