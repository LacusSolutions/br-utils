---
title: Como o CPF funciona
description: A estrutura do CPF, o dígito da região fiscal e o algoritmo dos dígitos verificadores, passo a passo.
sidebar:
  label: CPF
---

O **CPF** (Cadastro de Pessoas Físicas) é o número de identificação do contribuinte pessoa física emitido pela Receita Federal. Todo residente que paga impostos, abre conta em banco ou assina um contrato tem um.

## Estrutura

O CPF tem **11 dígitos**, normalmente escritos como `000.000.000-00`:

```text
 1 1 1 . 4 4 4 . 7 7 7 - 3 5
 └──── base (8) ───┘ │   └┴─ dígitos verificadores
                     └────── região fiscal
```

- **Dígitos 1 a 8**: o número base.
- **Dígito 9**: a região fiscal onde o CPF foi emitido (por exemplo, `8` = São Paulo, `7` = Rio de Janeiro e Espírito Santo, `0` = Rio Grande do Sul).
- **Dígitos 10 e 11**: dois dígitos verificadores calculados a partir dos anteriores.

## Dígitos verificadores

Os dois dígitos usam uma soma ponderada **módulo 11**.

**Primeiro dígito:** multiplique os 9 primeiros dígitos pelos pesos `10, 9, 8, …, 2`, some os produtos e pegue o resto da divisão da soma por 11. Se o resto for menor que 2, o dígito é `0`; senão, é `11 − resto`.

```text
dígitos  1   1   1   4   4   4   7   7   7
pesos   10   9   8   7   6   5   4   3   2
         10 + 9 + 8 + 28 + 24 + 20 + 28 + 21 + 14 = 162
162 mod 11 = 8  →  11 − 8 = 3
```

**Segundo dígito:** mesma ideia com os 10 primeiros dígitos (incluindo o novo `3`) e pesos `11, 10, …, 2`.

```text
dígitos  1   1   1   4   4   4   7   7   7   3
pesos   11  10   9   8   7   6   5   4   3   2
         11 + 10 + 9 + 32 + 28 + 24 + 35 + 28 + 21 + 6 = 204
204 mod 11 = 6  →  11 − 6 = 5
```

Então o CPF é `111.444.777-35`. O pacote `cpf-dv` faz exatamente isso. [Teste no playground](/pt-br/docs/playground/cpf/).

## O que os validadores rejeitam

Um CPF válido precisa:

1. Ter **exatamente 11 dígitos** depois de remover a pontuação.
2. **Não** ser uma sequência repetida (`000.000.000-00`, `111.111.111-11`, …). Elas passam no cálculo, mas nunca são emitidas.
3. Ter os **dois dígitos verificadores** iguais aos calculados.

Os validadores do BR Utils retornam `false` em qualquer uma dessas falhas e nunca lançam erro por dado ruim. Eles só lançam erro quando você passa o **tipo** errado (por exemplo, um número em vez de uma string). Veja [erros](/pt-br/docs/concepts/errors/).
