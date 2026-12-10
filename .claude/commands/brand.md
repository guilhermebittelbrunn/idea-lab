---
description: Dá nome, voz e cara a uma ideia. Propõe nomes que funcionem em todos os idiomas-alvo, com checagem de marca, domínio e perfis nos mercados de lançamento e de expansão, define voz, cores, fonte, raio e estilo, e grava em ideas/<slug>/brand.md e no bloco brand do kickoff.json. Pergunta só a escolha do nome.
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
- O `summary` do `complete_stage` e o `resumo` do arquivo abrem com o resultado em palavras e, quando a etapa
  dá nota, a nota de 35 com o mínimo (seção 14 da política). Os termos do motor (`continue`, `pivot`, `kill`,
  FUND, PASS) ficam só no frontmatter.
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

Com a `founder-brand`, gere nomes que funcionem em todos os idiomas-alvo do `market.md`, de lançamento e de
expansão (política, seção 10), e passe cada um pela checagem:

- **Idiomas:** em cada idioma-alvo, como se diz, se é fácil de escrever ouvindo e se tem sentido ruim, estranho ou
  de outra coisa. Um nome que só faz sentido em português pode ser ótimo no Brasil e opaco no resto.
- **Marca:** INPI (Brasil), USPTO (EUA), EUIPO (União Europeia), IMPI (México) e o registro dos outros mercados de
  lançamento, mais a WIPO Global Brand Database como varredura geral. Diga o que consultou e o que não deu para
  consultar.
- **Domínio:** `.com` (ou uma alternativa forte, como `get<nome>.com` ou `.app`) e o domínio de cada país de
  lançamento. Checar disponibilidade é permitido; registrar não (política, seção 4).
- **Perfis:** o mesmo identificador no Instagram, X e LinkedIn, ou onde o nicho estiver.
- **Confusão:** nenhum nome parecido com um concorrente do `founder/competitors.md`, em nenhum mercado.

Fique com até 4 nomes que passaram, pelo menos dois que funcionem em todos os idiomas-alvo. Se o melhor nome só
funciona num idioma, a pergunta traz as duas saídas da política: marca global com descritor por idioma, ou o nome
local no lançamento com um global já checado para a expansão. Se nenhum passar, gere outra rodada antes de
perguntar.

## Passo 2 — Escolha do nome

Recomende um nome e diga por quê, incluindo como ele funciona em cada idioma-alvo. Fora do modo board,
pergunte com `AskUserQuestion`; no modo board, siga o bloco acima. Se a resposta escrita levantar outro idioma
ou mercado, refaça a checagem para ele e pergunte de novo (política, seção 5).

## Passo 3 — Voz e aparência

1. `founder-brand`: voz, promessa em uma linha e tagline, em cada idioma de lançamento e de expansão.
2. **Tema da `hallmark`:** sorteie a direção visual com o passo 3 dela (`theme.mjs deal`, com o gênero que o
   nicho pede e o pedido da ideia como `--prompt`, e `--log ideas/<slug>/.hallmark/log.json`). Escolha entre os
   três temas o que combina com o nicho e a persona, e não repita o tema de outra ideia (seção "Aparência" dos
   `ideas/*/brand.md`). O tema é o que tira a marca da cara padrão de IA; registre o nome e o slug dele no
   `brand.md`. A `design-taste-frontend` entra para a voz e a copy: um sistema só, frases com voz própria, nada
   de texto genérico.
3. `frontend-design` e `ui-ux-pro-max`: direção visual dentro do tema, para o nicho e a persona. Escolha cor
   principal, cor de destaque, fonte (Google Fonts), raio e estilo. Confira o contraste das cores com o
   texto (WCAG AA).

## Passo 4 — Escrever

**`ideas/<slug>/brand.md`:**

```markdown
---
etapa: brand
veredito: continue
data: AAAA-MM-DD
resumo: <uma ou duas frases, até 280 caracteres: o que a etapa concluiu e o número que importa>
---

# Marca: <nome escolhido>

> **Etapa:** Marca (`/brand`) · **Resultado:** <Aprovada, ou a escolha do nome em aberto> · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

## Nome
| Nome | pt | en | es | Marca | Domínio | Perfis | Confusão | Resultado |
Escolhido e por quê.
## Por idioma
| Idioma | Como se diz | Tagline | Descritor |
## Voz
## Promessa e tagline
## Aparência
Tema da hallmark (nome e slug), cores (com contraste), fonte, raio, estilo e referências.
## Perguntas em aberto
```

**`ideas/<slug>/kickoff.json`:** preencha `product.name`, `product.tagline` e o bloco `brand`:
`primaryColor` e `accentColor` (hex), `radius` (`none`, `sm`, `md` ou `lg`), `font`, `style` (`minimal`,
`corporate`, `friendly` ou `bold`), `tone` (a voz em uma frase) e `references`. Deixe `logoUrl` vazio.

Valide o JSON. Passe o `brand.md` pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

O nome escolhido passou na checagem de marca, domínio e perfis, e voz, cores, fonte, raio e estilo estão no
`brand.md` e no `kickoff.json`.
