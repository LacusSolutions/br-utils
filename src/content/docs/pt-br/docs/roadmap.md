---
title: Roadmap
description: O que já está disponível, o que vem a seguir, e quais tipos de dados brasileiros e linguagens o BR Utils planeja suportar.
---

O roadmap é uma direção, não uma promessa. As prioridades mudam com o retorno da comunidade, então [abra uma issue](https://github.com/LacusSolutions/br-utils/issues/new/choose) ou vote com um 👍 nas que você precisa.

## Tipos de dados

### ✅ Disponível

| Tipo                  | O que é                                        | Operações                                          |
| --------------------- | ---------------------------------------------- | -------------------------------------------------- |
| **CPF**               | Cadastro de Pessoas Físicas                    | formatar · validar · gerar · dígitos verificadores |
| **CNPJ**              | Cadastro Nacional da Pessoa Jurídica, numérico | formatar · validar · gerar · dígitos verificadores |
| **CNPJ alfanumérico** | Novo formato a partir de julho de 2026         | formatar · validar · gerar · dígitos verificadores |

### 🟡 Próximos

| Tipo                  | O que é                                       | Observações                                                                                                    |
| --------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **CEP**               | Código de Endereçamento Postal (`00000-000`)  | Formatar, validar o formato e a faixa por UF. Um adaptador opcional de consulta de endereço está em avaliação. |
| **PIS / PASEP / NIT** | Número de inscrição social                    | Dígito verificador módulo 11, mesma família do CPF.                                                            |
| **Título de Eleitor** | Documento eleitoral                           | Dois dígitos verificadores, mais a UF emissora codificada no número.                                           |
| **CNH**               | Carteira Nacional de Habilitação              | 11 dígitos, dois dígitos verificadores.                                                                        |
| **RENAVAM**           | Registro Nacional de Veículos                 | 11 dígitos, um dígito verificador.                                                                             |
| **Placa de veículo**  | Padrão antigo `ABC-1234` e Mercosul `ABC1D23` | Validar, formatar e converter do padrão antigo para o Mercosul.                                                |

### 🔵 Em estudo

| Tipo                   | O que é                           | Por que é mais difícil                                                                  |
| ---------------------- | --------------------------------- | --------------------------------------------------------------------------------------- |
| **Chave PIX**          | Chave de pagamento instantâneo    | É preciso detectar o tipo de chave (CPF, CNPJ, e-mail, telefone, aleatória) antes.      |
| **Boleto**             | Boleto bancário                   | Conversão entre linha digitável e código de barras, formatos bancário e de arrecadação. |
| **Inscrição Estadual** | Cadastro de contribuinte estadual | 27 regras estaduais diferentes.                                                         |
| **RG**                 | Registro Geral                    | Sem padrão nacional; só alguns estados usam dígito verificador.                         |
| **CNS**                | Cartão Nacional de Saúde          | Duas faixas de numeração com regras diferentes.                                         |
| **Telefones**          | Fixo e celular brasileiros        | DDD, nono dígito, formatação.                                                           |

## Linguagens

| Linguagem               | Status        |
| ----------------------- | ------------- |
| JavaScript / TypeScript | ✅ Disponível |
| PHP                     | ✅ Disponível |
| Python                  | ✅ Disponível |
| Ruby                    | ✅ Disponível |
| Java / Kotlin           | 📅 Planejada  |
| Go                      | 📅 Planejada  |
| Rust                    | 📅 Planejada  |

## Projeto

- **Paridade nos nomes de erros.** Alinhar os nomes das classes de erro entre as linguagens (veja [erros](/pt-br/docs/concepts/errors/#nomes-entre-linguagens)).
- **API REST.** Uma API HTTP pública, com limite de uso, que encapsula as bibliotecas para ferramentas no-code e verificações rápidas.
- **CLI.** `npx br-utils cpf gen --format`, útil para scripts e para popular dados.
- **Mais playgrounds.** Um para cada novo tipo de dado, assim que for lançado.
