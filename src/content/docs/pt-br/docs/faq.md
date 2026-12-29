---
title: Perguntas frequentes
description: Perguntas frequentes sobre o BR Utils, tratamento de CPF e CNPJ, dados de teste gerados e o CNPJ alfanumérico.
sidebar:
  label: FAQ
---

## Os CPFs e CNPJs gerados são reais?

Eles são **matematicamente válidos** (os dígitos verificadores estão corretos), mas aleatórios. Um número gerado pode coincidir com o de uma pessoa ou empresa real. Use valores gerados apenas em testes, demonstrações e bancos de desenvolvimento, nunca para se passar por alguém ou burlar verificações. Veja os [termos de uso](/pt-br/docs/license/#termos-de-uso).

## Um CPF ou CNPJ válido significa que ele existe?

Não. A validação confere apenas a **estrutura e os dígitos verificadores**. Para saber se um documento está registrado e ativo, consulte a Receita Federal ou um provedor de dados autorizado.

## Preciso remover a pontuação antes de validar?

Não. Validadores e formatadores aceitam entrada crua (`11144477735`) ou formatada (`111.444.777-35`), e até arrays de strings.

## O BR Utils suporta o CNPJ alfanumérico?

Sim, em todas as linguagens. Validadores e geradores usam `alphanumeric` por padrão. Passe `type: 'numeric'` quando um sistema legado ainda aceitar só dígitos. [Detalhes](/pt-br/docs/concepts/cnpj/#o-cnpj-alfanumérico).

## Por que alguns pacotes se chamam `-utilities`?

Os nomes `-utils` já estavam em uso no PyPI e no RubyGems, então os agregadores lá são `br-utilities`, `cpf-utilities` (Ruby) e assim por diante. Os imports continuam consistentes (`br_utils` em Python, `BrUtils` em Ruby). Veja os [nomes dos pacotes](/pt-br/docs/packages/#nomes-dos-pacotes).

## Posso mascarar parte do CPF na tela (LGPD)?

Sim. Use a opção `hidden` do formatador, por exemplo `cpfFmt(cpf, { hidden: true })` → `111.***.***-**`. Você escolhe o caractere e o intervalo da máscara.

## É seguro colocar o resultado em HTML ou em uma URL?

Use `escape: true` para escapar o valor formatado para HTML, ou `encode: true` para codificá-lo para URL. Delimitadores personalizados podem conter caracteres que precisam de escape.

## Funciona no navegador?

Os pacotes JavaScript rodam em todo navegador moderno, têm builds ESM e UMD, e o próprio [playground](/pt-br/docs/playground/cpf/) os executa no navegador.

## Quando minha linguagem será suportada?

Java/Kotlin, Go e Rust estão planejadas. Acompanhe o [roadmap](/pt-br/docs/roadmap/) ou [ajude a construir](/pt-br/docs/contributing/).
