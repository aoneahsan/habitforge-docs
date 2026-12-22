---
id: api
title: "API HabitForge: базовый адрес и OpenAPI"
description: "REST API HabitForge: базовый адрес, файл OpenAPI 3.1 со всеми маршрутами и полями, ресурсы, постраничное чтение по курсору, лимиты и вид ошибок в ответе."
slug: /developers/api
sidebar_label: "Справочник API"
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - разработчикам
---

# API HabitForge

**Один REST API для ваших привычек, полностью описанный файлом OpenAPI, который собирается из того же источника.**

## Какой базовый адрес? {#what-is-the-base-address}

```text
https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $HABITFORGE_KEY" "https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/habits?limit=5"
```

## Где полный справочник? {#where-is-the-full-reference}

| Файл | Адрес |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.json) |
| То же самое в Markdown | [`/v1/openapi.md`](https://tmccieiihtqinjsceqil.supabase.co/functions/v1/api/v1/openapi.md) |

Оба получаются из кода, на котором работает API, поэтому в них нет несуществующих маршрутов и не пропущены настоящие.

## Какие есть ресурсы? {#what-are-the-resources}

| Ресурс | Что в нём | Можно |
|---|---|---|
| `habits` | Ваши привычки: сигнал, действие, награда, напоминание, назначенные дни | список, чтение, создание, изменение, удаление |
| `habit_schedules` | Все расписания, которые были у привычки; новое начинается сегодня | список, чтение, создание |
| `habit_pauses` | Когда каждая привычка приостановлена и возобновлена | список, чтение, создание, изменение |
| `checkins` | Все дни, в которые привычка отмечена | список, чтение, создание, удаление |
| `settings` | Язык, начало недели, часовой пояс, напоминания, оформление | список, чтение, изменение |
| `notifications` | Ваши уведомления и прочитаны ли они | список, чтение, изменение |
| `points` · `achievements` | Что вы заработали и открыли | список, чтение |
| `household` · `household_members` | Ваша семья и кто в ней состоит | список, чтение |
| `friends` · `friend_posts` · `friend_comments` · `friend_likes` | Ваши друзья и их действия, какими их показывает ваша лента | список, чтение |
| `challenges` · `challenge_members` | Челленджи, в которые вы вступили, и их участники | список, чтение |
| `habit_days` · `challenge_days` · `calendar` | Назначенные дни и даты челленджей | список, чтение |

Отметка, сделанная через API, засчитывается точно так же, как сделанная на главном экране: серия, верёвка и очки меняются одинаково, и срок, за который можно отметиться, тот же.

## Как работает постраничное чтение? {#how-does-pagination-work}

Списки приходят **по 20 строк на страницу**, самое большее — **50**. Если за страницей есть ещё, в ней стоит `meta.next_cursor`; отправьте его обратно как `cursor`, чтобы получить следующую. Курсор — это закладка, поэтому отметка, сделанная во время чтения, строки не сдвинет.

## А лимиты и ошибки? {#what-about-limits-and-errors}

Они одинаковы на всех маршрутах: см. [«Ключи доступа»](./authentication.md#what-are-the-rate-limits).
