---
description: Planeja a aquisição orgânica de uma ideia. Levanta palavras-chave por idioma, as páginas da landing e o CAC máximo que os números permitem, e grava em ideas/<slug>/seo.md. Só pergunta quando uma variante salva a ideia de um kill.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, WebSearch, WebFetch, AskUserQuestion
---

# /seo

Entrada: **$ARGUMENTS**

Você mostra como o cliente chega sem anúncio pago: o que ele busca, em que idioma, que páginas a landing
precisa ter e quanto dá para gastar para trazer cada um. Política: [`idea-policy.md`](../idea-policy.md).

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base.
- Esta etapa **não pergunta**. Decida e registre em "Decisões tomadas sem você".
  As exceções são uma variante que passa antes de um `kill` e o próprio `kill`: os dois viram `ask`, como
  mandam as seções 3 e 5 da política.
- Termine com commit de `ideas/<slug>/seo.md` e `ideas/<slug>/founder/` (`docs(ideas): ...`), push,
  `attach_artifact` do `seo.md` e `complete_stage(success)`; no `kill`, a
  pergunta de decisão da seção 3 da política e `needs_input`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
- O `summary` do `complete_stage` e o `resumo` do arquivo abrem com o resultado em palavras e, quando a etapa
  dá nota, a nota de 35 com o mínimo (seção 14 da política). Os termos do motor (`continue`, `pivot`, `kill`,
  FUND, PASS) ficam só no frontmatter.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia o dossiê até aqui: `idea.md`, `triage.md`, `market.md`, `pricing.md` e
   o `founder/` da ideia.
2. Leia o veredito mais recente (política, seção 3). Se for `kill` e uma pessoa disparou esta etapa
   (`run.trigger` `drag` ou `approve` no `get_card`, ou a etapa rodada à mão fora do board), é "Seguir mesmo
   assim": troque o veredito como manda a seção 3 da política, commite a troca e faça o trabalho desta etapa.
   Com `kill` e o board avançando sozinho (`transition`), não faça nada: termine com o resumo "ideia
   descartada em <etapa>". Com `pivot`, trabalhe sobre a variante escolhida no `variants.md` (política, seção
   3).

**Caminhos das skills `founder-*`:** onde a skill disser `founder/X`, use `ideas/<slug>/founder/X`.
Os comandos exatos dos scripts estão no `CLAUDE.md`, seção "Caminhos das skills `founder-*`".

Ainda não existe site: as skills de SEO entram aqui para **planejar**, não para auditar. Use os critérios
delas para escolher termos e páginas.

## Passo 1 — Posicionamento

`founder-marketing`: grava `founder/marketing.md` com a frase de posicionamento, o primeiro público e os
canais. O CAC máximo sai do `founder/numbers.json` (valor do cliente), nunca de chute.

## Passo 2 — Palavras-chave

Para cada idioma de lançamento do `market.md` (nos idiomas de expansão, só os termos principais e quem ocupa a
primeira página; política, seção 10):

- termos de problema ("como fazer X"), de solução ("app para X") e de comparação ("alternativa a <concorrente>");
- termos em que o concorrente forte de um mercado não aparece no outro: é onde a página nova ranqueia primeiro;
- intenção de cada termo e a página que responde a ele;
- volume e dificuldade quando houver fonte pública; sem fonte, diga que não há e estime pela concorrência
  nos resultados.

Use a `seo-audit` (o que uma página precisa para ranquear) e a `ai-seo` (o que faz uma resposta de IA citar
a página).

## Passo 3 — Landing

Liste as páginas do MVP da landing (home, preço, cada página de comparação, cada página de problema). Para
a home, escreva com a `copywriting` o título, o subtítulo e a chamada principal em cada idioma de
lançamento.

## Passo 4 — Escrever `ideas/<slug>/seo.md`

```markdown
---
etapa: seo
veredito: continue | pivot | kill
variante: <id, só no pivot>
data: AAAA-MM-DD
motivo: <só no kill e no pivot>
resumo: <uma ou duas frases, até 280 caracteres: o que a etapa concluiu e o número que importa>
---

# SEO: <nome de trabalho>

> **Etapa:** SEO (`/seo`) · **Resultado:** <Aprovada, Aprovada com ajuste ou Reprovada> · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

## Posicionamento
## Palavras-chave
### <idioma>
| Termo | Intenção | Volume (fonte) | Página |
## Páginas da landing
| Página | Rota | Termo principal | Objetivo |
## Copy da home
### <idioma>
## CAC máximo
Valor do cliente, CAC máximo e de onde veio cada número.
## Idiomas de expansão
| Idioma | Termo principal | Quem ocupa a primeira página | Abertura |
## Canais além do SEO
Comunidades e lugares do nicho em cada mercado de lançamento, sem anúncio pago.
## Decisões tomadas sem você
```

Se nenhum canal orgânico traz o cliente dentro do CAC máximo, o critério "aquisição barata" cai para 1. Antes
de reprovar, teste variantes no eixo "onde vende" (política, seção 7): loja de apps de uma plataforma que o
público já usa, diretório de fornecedores, parceiro que revende ou outro país. Grave o `variants.md`. Se uma
variante passar, ela vira pergunta, com a variante recomendada (política, seção 5); com a resposta, o veredito
é `pivot`, com `variante: <id>`. Sem variante que passe, `kill`, e o motivo cita a melhor delas. Com `kill`
ou `pivot`, grave também o `lesson.md` (política, seção 9).

Passe o `seo.md` pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

Palavras-chave por idioma, páginas da landing e CAC máximo estão escritos.
