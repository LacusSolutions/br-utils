---
title: Erros e exceções
description: A taxonomia de erros do BR Utils. O que lança erro, o que retorna false e como os nomes se relacionam entre linguagens.
sidebar:
  label: Erros
---

Todo pacote do BR Utils segue as mesmas regras, em todas as linguagens.

## Dado ruim nunca lança erro

Validar `'abc'`, uma string vazia ou um CPF com dígito errado é um caso normal. **Validadores retornam `false`.** **Formatadores chamam `onFail`**, que por padrão retorna uma string vazia, e você pode sobrescrevê-lo:

```ts
cpfFmt('123'); // ''
cpfFmt('123', { onFail: (v) => `CPF inválido: ${v}` }); // 'CPF inválido: 123'
```

## Erro de programação lança erro

Erros ficam reservados para **falhas no seu código**, e são de dois tipos:

| Tipo                  | Quando ocorre                                  | Exemplo                                                                                |
| --------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------- |
| **Erro de tipo**      | Um argumento tem o tipo errado                 | Passar um número em vez de string                                                      |
| **Violação de regra** | O valor tem o tipo certo, mas quebra uma regra | `hiddenStart: 12` (deve ser de 0 a 10), ou um prefixo de CNPJ com caracteres proibidos |

Em JavaScript, Python e nos pacotes de CNPJ em PHP, cada pacote tem duas classes base que você pode capturar para tratar todos os seus erros de uma vez: uma para erros de tipo (estendendo o `TypeError` nativo) e outra para violações de regra.

```ts
import { cpfFmt, CpfFormatterException } from 'br-utils';

try {
  cpfFmt('11144477735', { hidden: true, hiddenStart: 12 });
} catch (e) {
  if (e instanceof CpfFormatterException) {
    // e.name === 'CpfFormatterOptionsHiddenRangeInvalidException'
  }
}
```

## Nomes entre linguagens

Os dois tipos existem em todas as linguagens, mas os nomes das classes ainda diferem em alguns lugares. Alinhá-los está no [roadmap](/pt-br/docs/roadmap/).

| Linguagem  | Erro de tipo                                         | Violação de regra                                                   |
| ---------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| JavaScript | `CpfFormatterTypeError` (estende `TypeError`)        | `CpfFormatterException` (estende `Error`)                           |
| Python     | `CpfFormatterTypeError` (estende `TypeError`)        | `CpfFormatterException` (estende `Exception`)                       |
| PHP        | `CnpjFormatterTypeError` no CNPJ, `TypeError` no CPF | `CnpjFormatterException` no CNPJ, `InvalidArgumentException` no CPF |
| Ruby       | `TypeMismatchError` (estende `TypeError`)            | `DomainError` / `OutOfRangeError` (estendem `RangeError`)           |

O README de cada pacote lista todos os seus erros.
