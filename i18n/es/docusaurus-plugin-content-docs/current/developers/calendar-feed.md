---
id: calendar-feed
title: "Tus hábitos de HabitForge en tu calendario"
description: "Suscribe Google Calendar, Outlook o Apple Calendar a tus días de hábitos y las fechas de tus retos con un calendario de solo lectura que quitas cuando quieras."
slug: /developers/calendar-feed
sidebar_label: Calendario por suscripción
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desarrolladores
---

# Calendario por suscripción

**Un calendario por suscripción pone los días de tus hábitos y las fechas de tus retos en el calendario que ya miras.** Se actualiza
solo y únicamente se puede leer.

## ¿Cómo te suscribes? {#how-do-you-subscribe}

1. Abre **Configuración → Otras apps → Calendario por suscripción** y elige **Crear un calendario**.
2. Copia su dirección.
3. En Google Calendar elige **Other calendars → From URL**; en Outlook, **Add calendar → Subscribe from web**; en
   Apple Calendar, **File → New Calendar Subscription**. Pega la dirección.

Las apps de calendario consultan la dirección a su propio ritmo, muchas veces cada varias horas, así que un cambio puede tardar en aparecer.

## ¿Qué contiene? {#what-is-in-it}

Cada hábito activo en los días que toca, desde una semana atrás hasta ocho semanas adelante, a la hora de su recordatorio, y el
primer y el último día de cada reto al que te uniste. Los hábitos en pausa desaparecen mientras dure la pausa.

## ¿La dirección es secreta? {#is-the-address-a-secret}

Sí. Cualquiera que la tenga puede leer el calendario, así que trátala como una clave: lleva su propio token `hf_cal_`, que solo lee
este calendario. Puedes volver a ver la dirección con la [regla de los diez minutos](./authentication.md#can-you-see-a-key-again).

## ¿Cómo se detiene? {#how-do-you-stop-a-feed}

Presiona **Quitar** en Configuración → Otras apps. La dirección deja de funcionar al instante y tu app de calendario lo muestra
vacío o no disponible.
