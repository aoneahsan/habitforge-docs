---
id: rope-strength
title: "Fuerza de la cuerda: cómo se calcula"
description: "El medidor de fuerza de HabitForge. La cuerda se engrosa de un hilo hacia una cadena mientras sigues, y se deshilacha donde paraste. Se calcula, no se predice."
sidebar_label: Fuerza de la cuerda
sidebar_position: 3
last_update:
  date: 2026-09-01
  author: Ahsan Mahmood
topics:
  - hábitos
  - visualización
keywords:
  - fuerza del hábito
  - visualización de la cuerda
  - racha de hábitos visual
  - d3
---

# Fuerza de la cuerda

**La cuerda es la forma en que HabitForge muestra qué tan fuerte es un hábito.** Un hábito recién creado es un hilo delgado; mientras sigues registrando, se engrosa hacia una cadena. Si fallas, empieza a deshilacharse. La cuerda se dibuja con D3 y se actualiza cuando registras.

## Lo que mide {#what-it-measures}

La fuerza de la cuerda es un **cálculo determinista que se hace en tu dispositivo**: no es un modelo de aprendizaje automático ni una predicción. Combina tres cosas:

- **Racha actual**, 40 por ciento: cuántos días seguidos de los que marca el horario.
- **Promedio de tus hábitos**, 30 por ciento: cómo va el resto de tus hábitos.
- **Lo hecho hoy**, 30 por ciento: cuánto de hoy ya completaste.

Como es determinista, los mismos datos siempre producen la misma cuerda. No hay puntajes ocultos ni se adivina nada sobre ti.

## Cómo leer la cuerda {#reading-the-rope}

La cuerda pasa por etapas a medida que se fortalece, más o menos hilo → cordel → cuerda → cable → cadena. Una hebra delgada y deshilachada quiere decir un hábito nuevo o interrumpido hace poco; una gruesa y firme, un hábito que has sostenido mucho tiempo.

## Consejos {#tips}

- **Mira la tendencia, no el día.** Un día fallado deshilacha un poco la cuerda; lo que la adelgaza es fallar una y otra vez.
- **Deja que la imagen sea el recordatorio.** Para muchos hábitos, la cuerda es una señal más fuerte que una notificación.
- **Reparar es mejor que volver a empezar.** Después de un tropiezo, unos cuantos registros honestos reparan la cuerda a la vista.

## Qué sigue {#where-to-next}

- [Registros y rachas](./check-ins-and-streaks.md): lo que alimenta la cuerda.
- [Niveles y puntos](./levels-and-points.md): su equivalente para toda la cuenta.
- [Estadísticas](../features/analytics.md): los números detrás de la imagen.
