---
description: Dá nome, voz e cara a uma ideia. Propõe nomes com checagem de marca, domínio e perfis, define voz, cores, fonte, raio e estilo, e grava em ideas/<slug>/brand.md e no bloco brand do kickoff.json. Pergunta só a escolha do nome.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, WebSearch, WebFetch, AskUserQuestion
---

# /brand

Entrada: **$ARGUMENTS**

Você escolhe como o produto se chama, como fala e como aparece, para que o fork já nasça com a marca
aplicada. Política: [`idea-policy.md`](../idea-policy.md).

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base.
- A única pergunta é a escolha do nome: uma chamada `ask` com até 4 nomes que passaram na checagem e o
  recomendado, `complete_stage(needs_input)` e pare. Grave o `brand.md` com os candidatos antes de
  perguntar.
- Termine com commit de `ideas/<slug>/brand.md`, `ideas/<slug>/kickoff.json` e `ideas/<slug>/founder/`
  (`docs(ideas): ...`), push, `attach_artifact` do `brand.md` e `complete_stage`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia o dossiê até aqui e o `founder/` da ideia.
2. Leia o veredito mais recente (política, seção 3). Se for `kill` e uma pessoa disparou esta etapa
   (`run.trigger` `drag` ou `approve` no `get_card`, ou a etapa rodada à mão fora do board), é "Seguir mesmo
   assim": troque o veredito como manda a seção 3 da política, commite a troca e faça o trabalho desta etapa.
   Com `kill` e o board avançando sozinho (`transition`), não faça nada: termine com o resumo "ideia
   descartada em <etapa>". Com `pivot`, trabalhe sobre a variante escolhida no `variants.md` (política, seção
   3).

**Caminhos das skills `founder-*`:** onde a skill disser `founder/X`, use `ideas/<slug>/founder/X`.
Os comandos exatos dos scripts estão no `CLAUDE.md`, seção "Caminhos das skills `founder-*`".

## Passo 1 — Nomes

Com a `founder-brand`, gere nomes para os idiomas de lançamento e passe cada um pela checagem:

- **Marca:** busca no INPI (Brasil) e no registro do país de lançamento, quando houver consulta pública.
  Diga o que consultou e o que não deu para consultar.
- **Domínio:** `.com` e o domínio do país de lançamento. Checar disponibilidade é permitido; registrar não
  (política, seção 4).
- **Perfis:** o mesmo identificador no Instagram, X e LinkedIn, ou onde o nicho estiver.
- **Confusão:** nenhum nome parecido com um concorrente do `founder/competitors.md`.

Fique com até 4 nomes que passaram. Se nenhum passar, gere outra rodada antes de perguntar.

## Passo 2 — Escolha do nome

Recomende um nome e diga por quê. Fora do modo board, pergunte com `AskUserQuestion`; no modo board, siga
o bloco acima.

## Passo 3 — Voz e aparência

1. `founder-brand`: voz, promessa em uma linha e tagline.
2. `frontend-design` e `ui-ux-pro-max`: direção visual que combine com o nicho e a persona. Escolha cor
   principal, cor de destaque, fonte (Google Fonts), raio e estilo. Confira o contraste das cores com o
   texto (WCAG AA).

## Passo 4 — Escrever

**`ideas/<slug>/brand.md`:**

```markdown
---
etapa: brand
veredito: continue
data: AAAA-MM-DD
---

# Marca: <nome escolhido>

## Nome
| Nome | Marca | Domínio | Perfis | Confusão | Resultado |
Escolhido e por quê.
## Voz
## Promessa e tagline
## Aparência
Cores (com contraste), fonte, raio, estilo e referências.
## Perguntas em aberto
```

**`ideas/<slug>/kickoff.json`:** preencha `product.name`, `product.tagline` e o bloco `brand`:
`primaryColor` e `accentColor` (hex), `radius` (`none`, `sm`, `md` ou `lg`), `font`, `style` (`minimal`,
`corporate`, `friendly` ou `bold`), `tone` (a voz em uma frase) e `references`. Deixe `logoUrl` vazio.

Valide o JSON. Passe o `brand.md` pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

O nome escolhido passou na checagem de marca, domínio e perfis, e voz, cores, fonte, raio e estilo estão no
`brand.md` e no `kickoff.json`.
