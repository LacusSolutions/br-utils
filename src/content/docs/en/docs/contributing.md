---
title: Contributing
description: How to report bugs, suggest features, improve the docs, or add a language or data type to BR Utils.
---

BR Utils is built in the open, and every contribution counts: a typo fix, a bug report, a new data type or a whole new language.

## Repositories

| Repository                                                       | What lives there                 |
| ---------------------------------------------------------------- | -------------------------------- |
| [br-utils-js](https://github.com/LacusSolutions/br-utils-js)     | JavaScript / TypeScript packages |
| [br-utils-php](https://github.com/LacusSolutions/br-utils-php)   | PHP packages                     |
| [br-utils-py](https://github.com/LacusSolutions/br-utils-py)     | Python packages                  |
| [br-utils-ruby](https://github.com/LacusSolutions/br-utils-ruby) | Ruby gems                        |
| [br-utils](https://github.com/LacusSolutions/br-utils)           | This documentation site          |

## Report a bug

1. Search the existing issues in the language's repository.
2. If it is new, [open an issue](https://github.com/LacusSolutions/br-utils/issues/new/choose) with the package name and version, a minimal input that reproduces it, and the output you expected.
3. **Never paste real CPF or CNPJ numbers** from customers. Use a generated one from the [playground](/en/docs/playground/cpf/).

## Suggest a feature or data type

Open a [discussion](https://github.com/LacusSolutions/br-utils/discussions) describing the data type, its official specification (link to the government source), and real use cases. Check the [roadmap](/en/docs/roadmap/) first.

## Send a pull request

1. Fork the repository and create a branch.
2. Follow the repository's `CONTRIBUTING.md` for setup, tests and linting.
3. Use [Conventional Commits](https://www.conventionalcommits.org/) with the package folder as scope, for example `fix(cpf-fmt): handle empty hidden key`.
4. Add a changelog entry the way the repository asks (Changesets in JavaScript, `CHANGELOG.md` elsewhere).
5. **Keep parity.** A public API change in one language should be listed as an issue for the others.

## Improve these docs

Every page has an **Edit page** link at the bottom. Pages are plain Markdown (`.md`) or MDX (`.mdx`) under `src/content/docs/<locale>/`. Please update **both** `en` and `pt-br` when you change content. If you can only write one language, say so in the PR and we will translate.

## Code of conduct

Be kind and assume good intent. Harassment or discrimination of any kind is not tolerated. Maintainers may remove comments, issues or contributors that break this rule.
