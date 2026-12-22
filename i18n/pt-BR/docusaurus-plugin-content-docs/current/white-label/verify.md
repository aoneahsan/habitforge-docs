---
id: verify
title: "Verificar uma licença do HabitForge"
description: "Toda cópia licenciada do HabitForge publica um arquivo de licença. Verifique pela chave ou pelo domínio em que a cópia funciona e entenda cada resposta."
sidebar_label: Verificar uma licença
last_update:
  date: 2026-11-13
  author: Ahsan Mahmood
topics:
  - white-label
keywords:
  - verificar licença habitforge
  - conferir chave de licença
---

# Verificar uma licença

**Qualquer pessoa pode verificar se uma cópia do HabitForge é licenciada.** Abra a [página de verificação](https://habitforge.aoneahsan.com/verify-license) e cole a chave de licença ou o domínio em que a cópia funciona. A resposta vem do nosso serviço de licenças, nunca da própria cópia.

## O arquivo de licença {#the-licence-file}

Toda cópia licenciada publica um arquivo pequeno em:

```text
https://<the copy's domain>/.well-known/habitforge-white-label-license.json
```

Ele informa o produto, a chave de licença, o licenciado e o domínio, e leva direto à página de verificação com a chave já preenchida. O certificado fica ao lado dele, em PDF.

## O que a verificação mostra {#what-the-check-shows}

O nome do licenciado, as plataformas, os domínios e as datas: quando a licença foi emitida e até quando vão as atualizações. Ela nunca mostra um endereço de e-mail nem um preço.

| Resposta | O que significa |
| --- | --- |
| Licença ativa | A chave é verdadeira e a licença está em vigor |
| Emitida, ainda não configurada | Paga; a cópia ainda está sendo configurada |
| Revogada | A licença foi encerrada, por uso fora dos termos |
| Uma licença verdadeira, mas não para este domínio | O arquivo traz uma chave válida que não cobre esse domínio |
| Nenhum arquivo de licença neste domínio | O domínio não publica nenhum arquivo de licença |
