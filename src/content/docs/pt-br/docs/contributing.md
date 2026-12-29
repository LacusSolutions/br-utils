---
title: Como contribuir
description: Como reportar bugs, sugerir funcionalidades, melhorar a documentação ou adicionar uma linguagem ou tipo de dado ao BR Utils.
---

O BR Utils é construído em código aberto, e toda contribuição conta: a correção de um erro de digitação, um relato de bug, um novo tipo de dado ou uma linguagem inteira.

## Repositórios

| Repositório                                                      | O que tem lá                    |
| ---------------------------------------------------------------- | ------------------------------- |
| [br-utils-js](https://github.com/LacusSolutions/br-utils-js)     | Pacotes JavaScript / TypeScript |
| [br-utils-php](https://github.com/LacusSolutions/br-utils-php)   | Pacotes PHP                     |
| [br-utils-py](https://github.com/LacusSolutions/br-utils-py)     | Pacotes Python                  |
| [br-utils-ruby](https://github.com/LacusSolutions/br-utils-ruby) | Gems Ruby                       |
| [br-utils](https://github.com/LacusSolutions/br-utils)           | Este site de documentação       |

## Reportar um bug

1. Procure nas issues existentes do repositório da linguagem.
2. Se for novo, [abra uma issue](https://github.com/LacusSolutions/br-utils/issues/new/choose) com o nome e a versão do pacote, uma entrada mínima que reproduza o problema e o resultado esperado.
3. **Nunca cole CPFs ou CNPJs reais** de clientes. Use um gerado no [playground](/pt-br/docs/playground/cpf/).

## Sugerir uma funcionalidade ou tipo de dado

Abra uma [discussão](https://github.com/LacusSolutions/br-utils/discussions) descrevendo o tipo de dado, a especificação oficial (com link para a fonte do governo) e casos de uso reais. Confira o [roadmap](/pt-br/docs/roadmap/) antes.

## Enviar um pull request

1. Faça um fork do repositório e crie uma branch.
2. Siga o `CONTRIBUTING.md` do repositório para setup, testes e lint.
3. Use [Conventional Commits](https://www.conventionalcommits.org/) com a pasta do pacote como escopo, por exemplo `fix(cpf-fmt): handle empty hidden key`.
4. Adicione uma entrada de changelog do jeito que o repositório pede (Changesets em JavaScript, `CHANGELOG.md` nos demais).
5. **Mantenha a paridade.** Uma mudança de API pública em uma linguagem deve virar issue para as outras.

## Melhorar esta documentação

Toda página tem um link **Editar página** no rodapé. As páginas são Markdown simples (`.md`) ou MDX (`.mdx`) em `src/content/docs/<idioma>/`. Atualize **os dois** idiomas, `pt-br` e `en`, quando mudar o conteúdo. Se você só escreve em um idioma, avise no PR e nós traduzimos.

## Código de conduta

Seja gentil e presuma boa intenção. Assédio ou discriminação de qualquer tipo não são tolerados. Mantenedores podem remover comentários, issues ou participantes que descumprirem esta regra.
