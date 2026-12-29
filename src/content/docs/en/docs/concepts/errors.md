---
title: Errors and exceptions
description: The shared error taxonomy of BR Utils. What throws, what returns false, and how names map across languages.
sidebar:
  label: Errors
---

Every BR Utils package follows the same rules, in every language.

## Bad data never throws

Validating `'abc'`, an empty string or a CPF with a wrong digit is a normal case. **Validators return `false`.** **Formatters call `onFail`**, which returns an empty string by default, and you can override it:

```ts
cpfFmt('123'); // ''
cpfFmt('123', { onFail: (v) => `Invalid CPF: ${v}` }); // 'Invalid CPF: 123'
```

## Programmer errors do throw

Errors are reserved for **mistakes in your code**, and they come in two kinds:

| Kind               | Raised when                                  | Example                                                                      |
| ------------------ | -------------------------------------------- | ---------------------------------------------------------------------------- |
| **Type error**     | An argument has the wrong type               | Passing a number instead of a string                                         |
| **Rule violation** | A value has the right type but breaks a rule | `hiddenStart: 12` (must be 0–10), or a CNPJ prefix with forbidden characters |

In JavaScript, Python and the PHP CNPJ packages, each package has two base classes you can catch to handle all its errors at once: one for type errors (extending the native `TypeError`) and one for rule violations.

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

## Names across languages

The two kinds exist everywhere, but class names still differ in some places. Aligning them is on the [roadmap](/en/docs/roadmap/).

| Language   | Type error                                             | Rule violation                                                        |
| ---------- | ------------------------------------------------------ | --------------------------------------------------------------------- |
| JavaScript | `CpfFormatterTypeError` (extends `TypeError`)          | `CpfFormatterException` (extends `Error`)                             |
| Python     | `CpfFormatterTypeError` (extends `TypeError`)          | `CpfFormatterException` (extends `Exception`)                         |
| PHP        | `CnpjFormatterTypeError` for CNPJ, `TypeError` for CPF | `CnpjFormatterException` for CNPJ, `InvalidArgumentException` for CPF |
| Ruby       | `TypeMismatchError` (extends `TypeError`)              | `DomainError` / `OutOfRangeError` (extend `RangeError`)               |

Each package README lists its complete error list.
