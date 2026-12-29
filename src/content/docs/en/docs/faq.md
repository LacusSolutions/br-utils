---
title: FAQ
description: Frequently asked questions about BR Utils, CPF and CNPJ handling, generated test data, and the alphanumeric CNPJ.
---

## Are generated CPF and CNPJ numbers real?

They are **mathematically valid** (the check digits are correct) but random. A generated number may happen to belong to a real person or company. Use generated values only in tests, demos and development databases, never to impersonate anyone or bypass verification. See the [terms of use](/en/docs/license/#terms-of-use).

## Does a valid CPF or CNPJ mean it exists?

No. Validation only checks **structure and check digits**. To know whether a document is registered and active, you must query the Receita Federal or a licensed data provider.

## Do I need to strip punctuation before validating?

No. Validators and formatters accept raw (`11144477735`) or formatted (`111.444.777-35`) input, and even arrays of strings.

## Does BR Utils support the alphanumeric CNPJ?

Yes, in every language. Validators and generators default to `alphanumeric`. Pass `type: 'numeric'` when a legacy system still accepts only digits. [Details](/en/docs/concepts/cnpj/#the-alphanumeric-cnpj).

## Why are some packages called `-utilities`?

The `-utils` names were already taken on PyPI and RubyGems, so the aggregators there are `br-utilities`, `cpf-utilities` (Ruby) and so on. Imports stay consistent (`br_utils` in Python, `BrUtils` in Ruby). See [package names](/en/docs/packages/#package-names).

## Can I mask part of a CPF for display (LGPD)?

Yes. Use the formatter's `hidden` option, for example `cpfFmt(cpf, { hidden: true })` → `111.***.***-**`. You can choose the mask character and range.

## Is it safe to put the output in HTML or a URL?

Use `escape: true` to HTML-escape the formatted value, or `encode: true` to URL-encode it. Custom delimiters can contain characters that need escaping.

## Does it work in the browser?

The JavaScript packages run in every modern browser, ship ESM and UMD builds, and the [playground](/en/docs/playground/cpf/) itself runs them client-side.

## When will my language be supported?

Java/Kotlin, Go and Rust are planned. Follow the [roadmap](/en/docs/roadmap/), or [help build one](/en/docs/contributing/).
