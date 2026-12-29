---
title: Roadmap
description: What is available today, what is coming next, and which Brazilian data types and languages BR Utils plans to support.
---

The roadmap is a direction, not a promise. Priorities change with community feedback, so [open an issue](https://github.com/LacusSolutions/br-utils/issues/new/choose) or vote with a 👍 on the ones you need.

## Data types

### ✅ Available

| Type                  | What it is                | Operations                                  |
| --------------------- | ------------------------- | ------------------------------------------- |
| **CPF**               | Individual taxpayer ID    | format · validate · generate · check digits |
| **CNPJ**              | Business tax ID, numeric  | format · validate · generate · check digits |
| **Alphanumeric CNPJ** | New format from July 2026 | format · validate · generate · check digits |

### 🟡 Up next

| Type                  | What it is                               | Notes                                                                                                |
| --------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **CEP**               | Postal code (`00000-000`)                | Format, validate the shape and the UF range. An optional address lookup adapter is being considered. |
| **PIS / PASEP / NIT** | Social security enrolment number         | Modulo 11 check digit, same family as CPF.                                                           |
| **Título de Eleitor** | Voter ID                                 | Two check digits, plus the issuing UF encoded in the number.                                         |
| **CNH**               | Driver's license                         | 11 digits, two check digits.                                                                         |
| **RENAVAM**           | Vehicle registry                         | 11 digits, one check digit.                                                                          |
| **License plate**     | Legacy `ABC-1234` and Mercosul `ABC1D23` | Validate, format, and convert legacy to Mercosul.                                                    |

### 🔵 Exploring

| Type                   | What it is                    | Why it is harder                                                        |
| ---------------------- | ----------------------------- | ----------------------------------------------------------------------- |
| **PIX key**            | Instant-payment key           | Must detect the key type (CPF, CNPJ, e-mail, phone, random UUID) first. |
| **Boleto**             | Bank slip                     | Typeable line ↔ barcode conversion, bank and utility formats.           |
| **Inscrição Estadual** | State tax registration        | 27 different state rules.                                               |
| **RG**                 | State ID card                 | No national standard; only some states use check digits.                |
| **CNS**                | National health card          | Two numbering ranges with different rules.                              |
| **Phone numbers**      | Brazilian landline and mobile | Area codes (DDD), the ninth digit, formatting.                          |

## Languages

| Language                | Status       |
| ----------------------- | ------------ |
| JavaScript / TypeScript | ✅ Available |
| PHP                     | ✅ Available |
| Python                  | ✅ Available |
| Ruby                    | ✅ Available |
| Java / Kotlin           | 📅 Planned   |
| Go                      | 📅 Planned   |
| Rust                    | 📅 Planned   |

## Project

- **Error naming parity.** Align error class names across languages (see [errors](/en/docs/concepts/errors/#names-across-languages)).
- **REST API.** A public, rate-limited HTTP API that wraps the libraries for no-code tools and quick checks.
- **CLI.** `npx br-utils cpf gen --format`, handy for scripts and seeding data.
- **More playgrounds.** One per new data type, as soon as it ships.
