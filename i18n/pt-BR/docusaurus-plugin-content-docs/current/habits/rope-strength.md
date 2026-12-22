---
id: rope-strength
title: "Força da corda: como ela é calculada"
description: "A medida de força do HabitForge: a corda engrossa de um fio até uma corrente enquanto você continua, e desfia onde você parou. É um cálculo, não uma previsão."
sidebar_label: Força da corda
sidebar_position: 3
last_update:
  date: 2026-09-01
  author: Ahsan Mahmood
topics:
  - hábitos
  - visualização
keywords:
  - força do hábito
  - visualização da corda
  - sequência de hábitos visual
  - d3
---

# Força da corda

**A corda é o jeito de o HabitForge mostrar a força de um hábito.** Um hábito recém-criado é um fio fino; conforme você faz check-in, ele engrossa rumo a uma corrente. Se você deslizar, ele começa a desfiar. A corda é desenhada com D3 e muda a cada check-in.

## O que ela mede {#what-it-measures}

A força da corda é um **cálculo determinístico, feito no seu aparelho**: não é um modelo de aprendizado de máquina nem uma previsão. Ela junta três coisas:

- **Sequência atual**, 40 por cento: quantos dias previstos seguidos.
- **Média entre os seus hábitos**, 30 por cento: como estão indo os outros.
- **Feito hoje**, 30 por cento: quanto do dia de hoje você já concluiu.

Como o cálculo é determinístico, os mesmos dados sempre produzem a mesma corda. Não há nota escondida, e nada é adivinhado sobre você.

## Como ler a corda {#reading-the-rope}

A corda passa por estágios conforme se fortalece, mais ou menos assim: fio → barbante → corda → cabo → corrente. Um fio fino e desfiado indica um hábito novo ou interrompido há pouco; uma corda grossa e firme, um hábito que você mantém há muito tempo.

## Dicas {#tips}

- **Olhe a tendência, não o dia.** Um dia perdido desfia um pouco a corda; o que a afina é uma série de faltas.
- **Deixe o desenho ser o lembrete.** Para muitos hábitos, a corda é um gatilho mais forte que uma notificação.
- **Reconstruir é melhor que recomeçar.** Depois de um deslize, alguns check-ins honestos já consertam a corda a olhos vistos.

## Para onde ir agora {#where-to-next}

- [Check-ins e sequências](./check-ins-and-streaks.md): o que alimenta a corda.
- [Níveis e pontos](./levels-and-points.md): o equivalente para a conta toda.
- [Análises](../features/analytics.md): os números por trás do desenho.
