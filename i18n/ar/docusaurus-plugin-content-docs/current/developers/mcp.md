---
id: mcp
title: "كيف تربط مساعدًا ذكيًا مع HabitForge"
description: "اربط مساعدًا ذكيًا مع HabitForge عبر MCP: العنوان، والخطوات في Claude وChatGPT وClaude Code وCursor، وصفحة الموافقة، وحذف لا يتم إلا بتأكيدك."
slug: /developers/mcp
sidebar_label: "المساعدات الذكية (MCP)"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - المطوّرون
---

# ربط مساعد ذكي (MCP)

**يستطيع Claude وChatGPT ومساعدات أخرى قراءة عاداتك وتسجيل إنجازها حين تطلب.** قل *«تأملت هذا الصباح»* فيسجّل المساعد إنجاز العادة، واسأل *«أي العادات فاتتني هذا الأسبوع؟»* فيقرأ تسجيلاتك. وكل مساعد يرسلك أولًا إلى صفحة في HabitForge تقرر فيها ما يصل إليه.

## ما العنوان؟ {#what-is-the-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

هو أيضًا في **«الإعدادات ← التطبيقات الأخرى»** مع زر للنسخ. ولن تحتاج أبدًا إلى لصق مفتاح في المساعد.

## كيف تربط كل مساعد؟ {#how-do-you-connect-each-assistant}

تتغيّر القوائم في هذه التطبيقات من إصدار إلى آخر. إذا لم تطابق خطوة ما تراه، فابحث في إعدادات التطبيق عن **Connectors**.

### Claude {#claude}

1. في Claude افتح **Settings → Connectors** واختر **Add custom connector**.
2. سمّه HabitForge والصق العنوان المذكور أعلاه.
3. اضغط **Connect**. يفتح Claude صفحة في HabitForge؛ حدد ما يصل إليه ووافق.

### ChatGPT {#chatgpt}

1. في ChatGPT افتح **Settings → Apps and connectors** وفعّل وضع المطوّر من **Advanced**.
2. اختر **Create**، وسمّه HabitForge، والصق العنوان المذكور أعلاه.
3. حين يفتح ChatGPT صفحة HabitForge حدد ما يصل إليه ووافق.

### Claude Code {#claude-code}

```bash
claude mcp add --transport http habitforge https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp
```

ثم اكتب `/mcp` في Claude Code واختر **habitforge** لتسجيل الدخول.

### Cursor {#cursor}

أضف هذا إلى `~/.cursor/mcp.json` واحفظه، ثم اضغط زر تسجيل الدخول الذي يعرضه Cursor بجانب HabitForge:

```json
{ "mcpServers": { "habitforge": { "url": "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/mcp" } } }
```

## ماذا تسأل صفحة الموافقة؟ {#what-does-the-consent-page-ask}

تسمّي التطبيق، وتعرض العنوان الذي ستعود إليه، وتسرد ما سيصل إليه بالمجموعات نفسها التي في [مفتاح الوصول](./authentication.md#what-do-the-scopes-mean): **«قراءة»** محددة، ولا يُحدَّد **«تغيير»** ولا **«حذف»**. ويمكنك تسمية الربط، مثل *«Claude على حاسوبي»*. ولا يُشارك شيء حتى توافق.

## كيف يجري الحذف؟ {#how-are-removals-handled}

لا يحذف المساعد أبدًا في خطوة واحدة. حين يريد حذف عادة أو التراجع عن تسجيل، يحصل على رابط لصفحة في HabitForge تعرض ما الذي سيختفي بالضبط. والحذف هناك بيدك أنت، وإن لم تفعل شيئًا انتهى الطلب بعد عشر دقائق.

## كيف تلغي الربط؟ {#how-do-you-disconnect-it}

**«الإعدادات ← التطبيقات الأخرى ← التطبيقات المرتبطة ← إزالة».** يتوقف الوصول فورًا، حتى في منتصف محادثة.
