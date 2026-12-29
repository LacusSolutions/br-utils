---
title: How CNPJ works
description: CNPJ structure, branch numbers, the new alphanumeric CNPJ from July 2026, and its check-digit algorithm.
sidebar:
  label: CNPJ
---

The **CNPJ** (_Cadastro Nacional da Pessoa Jurídica_) identifies companies and other legal entities in Brazil.

## Structure

A CNPJ has **14 characters**, written as `00.000.000/0000-00`:

```text
 1 2 . A B C . 3 4 5 / 0 1 D E - 3 5
 └──── root (8) ────┘ └ branch ┘ └┴─ check digits
```

- **Positions 1–8**: the company root, shared by the headquarters and all its branches.
- **Positions 9–12**: the branch (_filial_). `0001` is usually the headquarters.
- **Positions 13–14**: two numeric check digits.

## The alphanumeric CNPJ

Brazil is running out of numeric CNPJs. Following [IN RFB nº 2.229/2024](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico), new registrations from **July 2026** may use **uppercase letters (A–Z) in the first 12 positions**. The check digits stay numeric, and existing numeric CNPJs remain valid.

|                   | Example              | Accepted by BR Utils           |
| ----------------- | -------------------- | ------------------------------ |
| Numeric (classic) | `03.603.568/0001-95` | ✅                             |
| Alphanumeric      | `12.ABC.345/01DE-35` | ✅                             |
| Lowercase input   | `12.abc.345/01de-35` | ✅ with `caseSensitive: false` |

Things to review in your own systems:

- **Database columns** typed as integers or numeric strings must become `CHAR(14)` / `VARCHAR`.
- **Input masks** that accept only digits must accept letters.
- **Sorting and comparisons** that assume numbers must use strings.

Use the validator's `type: 'numeric'` option while a legacy integration still rejects letters.

## Check digits

The same **modulo 11** idea as [CPF](/en/docs/concepts/cpf/#check-digits), with one twist: each character's value is its **ASCII code minus 48**. Digits keep their usual value (`'7'` → 7) and letters continue the sequence (`'A'` → 17, `'B'` → 18, … `'Z'` → 42).

**First digit:** multiply the 12 values by the weights `5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2`, add the products, and take the remainder of the sum divided by 11. If the remainder is less than 2 the digit is `0`, otherwise it is `11 − remainder`.

**Second digit:** repeat with the 13 values (including the first digit) and weights `6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2`.

For `12ABC34501DE` this gives `3` and `5`, so the full CNPJ is `12.ABC.345/01DE-35`. [See it in the playground](/en/docs/playground/cnpj/).
