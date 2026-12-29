---
title: Como o CNPJ funciona
description: Estrutura do CNPJ, número da filial, o novo CNPJ alfanumérico de julho de 2026 e o cálculo dos dígitos verificadores.
sidebar:
  label: CNPJ
---

O **CNPJ** (Cadastro Nacional da Pessoa Jurídica) identifica empresas e outras entidades jurídicas no Brasil.

## Estrutura

O CNPJ tem **14 caracteres**, escritos como `00.000.000/0000-00`:

```text
 1 2 . A B C . 3 4 5 / 0 1 D E - 3 5
 └──── raiz (8) ────┘ └ filial ┘ └┴─ dígitos verificadores
```

- **Posições 1 a 8**: a raiz da empresa, compartilhada pela matriz e por todas as filiais.
- **Posições 9 a 12**: a filial. `0001` normalmente é a matriz.
- **Posições 13 e 14**: dois dígitos verificadores numéricos.

## O CNPJ alfanumérico

Os CNPJs numéricos estão acabando. Conforme a [IN RFB nº 2.229/2024](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico), novas inscrições a partir de **julho de 2026** podem usar **letras maiúsculas (A–Z) nas 12 primeiras posições**. Os dígitos verificadores continuam numéricos, e os CNPJs numéricos existentes continuam válidos.

|                        | Exemplo              | Aceito pelo BR Utils          |
| ---------------------- | -------------------- | ----------------------------- |
| Numérico (tradicional) | `03.603.568/0001-95` | ✅                            |
| Alfanumérico           | `12.ABC.345/01DE-35` | ✅                            |
| Entrada em minúsculas  | `12.abc.345/01de-35` | ✅ com `caseSensitive: false` |

O que revisar nos seus sistemas:

- **Colunas de banco** do tipo inteiro ou string numérica precisam virar `CHAR(14)` / `VARCHAR`.
- **Máscaras de entrada** que aceitam só dígitos precisam aceitar letras.
- **Ordenações e comparações** que assumem números precisam usar strings.

Use a opção `type: 'numeric'` do validador enquanto uma integração legada ainda rejeitar letras.

## Dígitos verificadores

A mesma ideia de **módulo 11** do [CPF](/pt-br/docs/concepts/cpf/#dígitos-verificadores), com um detalhe: o valor de cada caractere é o **código ASCII menos 48**. Dígitos mantêm o valor usual (`'7'` → 7) e letras continuam a sequência (`'A'` → 17, `'B'` → 18, … `'Z'` → 42).

**Primeiro dígito:** multiplique os 12 valores pelos pesos `5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2`, some os produtos e pegue o resto da divisão da soma por 11. Se o resto for menor que 2, o dígito é `0`; senão, é `11 − resto`.

**Segundo dígito:** repita com os 13 valores (incluindo o primeiro dígito) e os pesos `6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2`.

Para `12ABC34501DE` o resultado é `3` e `5`, então o CNPJ completo é `12.ABC.345/01DE-35`. [Veja no playground](/pt-br/docs/playground/cnpj/).
