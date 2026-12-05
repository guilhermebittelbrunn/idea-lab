---
etapa: triage
veredito: kill
nota: 16
data: 2026-12-05
motivo: conselho com média 4,0 (abaixo de 5) e o Fechou já entrega aceite, lembrete e recibo com Pix, com plano grátis de 30 orçamentos
---

# Triagem: Orçamento por Link

## Veredito
Kill. O conselho deu média 4,0, que a política conta como "pass", e o espaço que a ideia apontava como livre já está ocupado: o Fechou junta aceite registrado, lembrete após 3 dias sem resposta e recibo com Pix, com plano grátis de 30 orçamentos por mês. A nota é 16 de 25, abaixo do corte de 18.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | 17.075.033 MEIs ativos, 8.721.841 em Serviço ([Fecomércio MG](https://fecomerciomg.org.br/wp-content/uploads/2026/07/Estudo-sobre-o-MEI-2026.pdf), via `founder/demand.md`, consulta 2026-12-05). Sem volume de busca público para nenhum termo, e a evidência da dor é fraca: um relato de eletricista que termina vendendo um app e artigos de fornecedores de software. |
| Disposição a pagar | 4 | Cinco apps diretos cobram de R$ 29,99 a R$ 39,90 por mês (mediana R$ 39,00); Fechou Pro a R$ 39,90 ([competitors.md](founder/competitors.md), 2026-12-05). As queixas são finas, menos de 3 avaliações por tema. |
| Aquisição barata | 2 | A primeira página de "modelo de orçamento" e "gerar orçamento grátis" é de Produttivo, InfinitePay, Contabilizei, Neon e Jotform (`founder/demand.md`). Meu Ajudante já faz YouTube para eletricista. Não há custo de aquisição medido nem canal de comunidade comprovado. |
| Tamanho do MVP | 4 | CRUD, auth, link público, Pix BR Code estático e PDF cabem no core em cerca de 2 a 3 semanas. Sem integração com banco. Estimativa minha, sem protótipo. |
| Encaixe no portfólio | 3 | Reaproveita a stack do core e o mercado brasileiro em português. O portfólio está vazio e o dossiê não traz evidência de mercado já atendido. |
| **Total** | **16/25** | Abaixo de 18. Nenhum critério com 1. |

## Gate A
- [ ] Conselho não votou "pass": **falha**. Voto 2 fund if e 1 pass; média 4,0, abaixo de 5.
- [x] Concorrente cobrando ou demanda de busca: passa. Fechou (grátis 30/mês, Pro R$ 39,90), Fazer Orçamento (R$ 39/mês), Meu Ajudante (R$ 34,90), Orçafy (R$ 39,90), com fonte em `competitors.md`.
- [x] MVP cabe no core em até 3 semanas: passa, pela estimativa acima.

## Conselho
Offers 4 (fund if), Monopoly 3 (pass), Product 5 (fund if). Mais de um membro levantou: sem diferencial próprio, preço baixo como única diferença, e nenhum canal conhecido para os primeiros 100 pagantes. Detalhes em `founder/board.md`.

## Concorrentes
- **Fechou** (fechou.pro): aceite com assinatura e data, fila de orçamentos sem resposta após 3 dias com botão de WhatsApp, Pix com QR e recibo em PDF. Grátis até 30 orçamentos por mês; Pro R$ 39,90. Quase tudo vem do site dele, não há nota pública.
- **Fazer Orçamento:** R$ 39/mês, assinatura digital e recibo, 4,9 com 327 avaliações. Lembrete e Pix não apareceram nas páginas lidas.
- **Meu Ajudante** R$ 34,90 (4,9, cerca de 2,8 mil avaliações), **Orçafy** R$ 39,90, **Orçamento Perfeito** a partir de R$ 29,99.
- Queixas: todas finas. Erros no app e no Pro do Orçamento Perfeito; perda de dados após o teste (alegação do próprio Fechou, não verificada).
- Lacuna de função comprovada: nenhuma. O Pro de R$ 19,90 fica abaixo de todos, mas a franquia grátis da ideia (5) é seis vezes menor que a do Fechou (30).

## Painel rápido
Não rodado. A política já mata a ideia pelo conselho e pelo scorecard, então os 20 compradores simulados não mudariam o veredito, e o painel é teto de compra, não previsão. Se a ideia for reaberta, rode `founder-consumer --quick` primeiro.

## Riscos para as próximas etapas
Para reabrir a ideia seria preciso: um nicho único com distribuição já em mãos, um mecanismo de retenção que o Fechou não tenha, teste do Fechou e do Fazer Orçamento no produto (lembrete e Pix não confirmados no segundo), volume de busca real (Planejador de Palavras-chave) e conversas reais de prestadores, que o WebFetch não alcançou (Reddit, Facebook).
