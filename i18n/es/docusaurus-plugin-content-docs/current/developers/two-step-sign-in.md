---
id: two-step-sign-in
title: "Inicio de sesión en dos pasos en HabitForge"
description: "Activa el inicio de sesión en dos pasos con una app de autenticación: códigos de recuperación, un navegador recordado siete días y qué hacer sin el celular."
slug: /developers/two-step-sign-in
sidebar_label: Inicio de sesión en dos pasos
last_update:
  date: 2026-11-20
  author: Ahsan Mahmood
topics:
  - desarrolladores
---

# Inicio de sesión en dos pasos

**El inicio de sesión en dos pasos pide, después de Google, un código de seis dígitos de tu celular,** así que una sesión de Google robada no basta
para abrir tus hábitos, tus claves ni tus apps conectadas.

## ¿Cómo se activa? {#how-do-you-turn-it-on}

1. Abre **Configuración → Seguridad** y elige **Activar el inicio de sesión en dos pasos**.
2. Escanea el código con una app de autenticación (Google Authenticator, 1Password, Authy o cualquier app TOTP), o escribe la
   clave que muestra.
3. Escribe los seis dígitos que te da.
4. Guarda los diez códigos de recuperación y marca que los guardaste.

## ¿Para qué son los códigos de recuperación? {#what-are-recovery-codes-for}

Cada uno te permite iniciar sesión una vez sin tu celular. HabitForge los muestra cuando activas los dos pasos y nunca más;
**Crear códigos de recuperación nuevos** reemplaza el juego completo. Guárdalos en un lugar que no sea el celular, como un gestor de contraseñas. Al usar
uno recibes un correo, para que sepas si no fuiste tú.

## ¿Qué hace “Recordar este navegador”? {#what-does-remember-this-browser-do}

En la pantalla del código puedes marcar **Recordar este navegador durante 7 días**. Está desactivado mientras no lo marques. Durante esa semana,
este navegador omite el código; Google se sigue pidiendo siempre. Un navegador recordado nunca vale para volver a mostrar una
clave ni para las páginas de administración, que siempre quieren un código nuevo. **Configuración → Seguridad** enumera los navegadores que
recordaste, y **Olvidar** termina con uno al instante.

## ¿Dónde más pide un código? {#where-else-does-it-ask-for-a-code}

Antes de que HabitForge vuelva a mostrar una clave de acceso, el secreto de un webhook o la dirección de un calendario, y cuando apruebas un
asistente. Un asistente que solo puede leer omite el código en un navegador que recordaste; uno que puede cambiar o
eliminar algo lo pide siempre.

## ¿Perdiste el celular y los códigos? {#lost-your-phone-and-your-codes}

Escríbenos desde [Ayuda](https://habitforge.aoneahsan.com/help). Soporte comprueba que eres tú antes de desactivar el inicio de sesión en dos
pasos, te da una referencia que empieza con `HF-`, y HabitForge te envía un correo cuando está hecho, para que puedas configurarlo
otra vez en el celular nuevo.

## ¿La administración tiene que usarlo? {#do-admins-have-to-use-it}

Sí. El propio equipo de HabitForge no puede abrir una página de administración sin un código escrito en ese mismo inicio de sesión.
