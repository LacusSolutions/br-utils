---
title: How CPF works
description: The structure of a CPF number, the fiscal region digit and the check-digit algorithm, step by step.
sidebar:
  label: CPF
---

The **CPF** (*Cadastro de Pessoas Físicas*) is the individual taxpayer ID issued by Brazil's Receita Federal. Every resident who pays taxes, opens a bank account or signs a contract has one.

## Structure

A CPF has **11 digits**, usually written as `000.000.000-00`:

```text
 1 1 1 . 4 4 4 . 7 7 7 - 3 5
 └──── base (8) ───┘ │   └┴─ check digits
                     └────── fiscal region
```

- **Digits 1–8**: the base number.
- **Digit 9**: the fiscal region where the CPF was issued (for example `8` = São Paulo, `7` = Rio de Janeiro and Espírito Santo, `0` = Rio Grande do Sul).
- **Digits 10–11**: two check digits computed from the previous ones.

## Check digits

Both digits use a **modulo 11** weighted sum.

**First digit:** multiply the first 9 digits by the weights `10, 9, 8, …, 2`, add the products, and take the remainder of the sum divided by 11. If the remainder is less than 2 the digit is `0`, otherwise it is `11 − remainder`.

```text
digits   1   1   1   4   4   4   7   7   7
weights 10   9   8   7   6   5   4   3   2
         10 + 9 + 8 + 28 + 24 + 20 + 28 + 21 + 14 = 162
162 mod 11 = 8  →  11 − 8 = 3
```

**Second digit:** same idea with the first 10 digits (including the new `3`) and weights `11, 10, …, 2`.

```text
digits   1   1   1   4   4   4   7   7   7   3
weights 11  10   9   8   7   6   5   4   3   2
         11 + 10 + 9 + 32 + 28 + 24 + 35 + 28 + 21 + 6 = 204
204 mod 11 = 6  →  11 − 6 = 5
```

So the CPF is `111.444.777-35`. The `cpf-dv` package does exactly this. [Try it in the playground](/en/docs/playground/cpf/).

## What validators reject

A valid CPF must:

1. Have **exactly 11 digits** after stripping formatting.
2. **Not** be a repeated sequence (`000.000.000-00`, `111.111.111-11`, …). These pass the math but are never issued.
3. Have **both check digits** matching the computed ones.

BR Utils validators return `false` for any of these failures and never throw on bad data. They only throw when you pass the wrong **type** (for example a number instead of a string). See [errors](/en/docs/concepts/errors/).
