---
etapa: decide
veredito: graduate
nota: 25
data: 2026-12-17
motivo: Nota 25 de 35 no corte, sem critério com 1, margem de US$ 20,56 por empresa com a infra; o canal do consultor e o aceite do auditor seguem sem prova.
resumo: Aprovada para virar produto, nota 25 de 35 (mínimo 25), no limite. Cada empresa deixa US$ 20,56 por mês e 2 pagam a infra, mas 0 de 100 compradores simulados compram. Antes de construir, um auditor e três consultores reais precisam dizer sim.
---

# Decisão: Versiona

> **Etapa:** Decisão (`/decide`) · **Resultado:** Aprovada para virar produto: nota 25 de 35 (mínimo 25) · 2026-12-17
>
> Aprovada para virar produto, nota 25 de 35 (mínimo 25), no limite. Cada empresa deixa US$ 20,56 por mês e 2 pagam
> a infra, mas 0 de 100 compradores simulados compram. Antes de construir, um auditor e três consultores reais
> precisam dizer sim.
>
> **Próximo passo:** com a aprovação desta coluna, a Graduação pergunta o nome e o dono do repositório e cria o
> `versiona`. Quem aprova está aceitando construir com o canal ainda sem prova; o teste com consultores e auditor
> vai na frente do código (ver "Riscos").

## Resultado

**Aprovada para virar produto: nota 25 de 35 (mínimo 25).** As etapas depois da Triagem não trouxeram fato que
mude alguma nota para cima nem para baixo, então a nota fica onde estava, exatamente no corte. A ideia passa pela
régua da política, que aceita canal nomeado e alcançável sem prova de venda, mas não tem folga: um único sinal
contra o canal do consultor a derruba para 24.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | Nada. A cláusula 7.5 obriga o controle, há 41.616 certificados na Espanha e a transição para a ISO 9001:2026 vai até setembro de 2029. O SEO não achou volume de busca com fonte, então não sobe para 5. |
| Disposição a pagar | 3 | 3 | Na Espanha, Kawak e Isolución cobram a partir de US$ 238 e US$ 280 por mês ([Capterra España](https://www.capterra.es/compare/211071/1026861/kawak/vs/isolucin-calidad), 2026-12-14). O teste do substituto grátis segue de pé: aprovação registrada por versão, ciência ligada à lista mestra e aviso de revisão são o que a pasta com Google Forms não faz. O painel de 100 não comprou e 63 querem saber se o auditor aceita o registro; sem reclamação de cliente nem custo medido de não conformidade, não sobe para 4. |
| Aquisição barata | 3 | 3 | É o critério em risco. Segue em 3 porque o canal é nomeado e alcançável, com fonte: a rede de consultores da LRQA na Espanha ([LRQA](https://www.lrqa.com/es-es/red-de-consultores/), 2026-12-14), o diretório da Advisera em espanhol e a cauda longa em espanhol, onde a busca de software mostrou comparativos e poucos produtos de autoatendimento (`seo.md`). Contra: no painel de 100, os 20 que "seguem o consultor" não compraram e 27 desconfiam da comissão; o QMS2GO, de onde vem o número de 25%, cobra de 12 a 51 vezes mais por mês (`market.md`). Isso é objeção de painel, não fato que tire o canal do alcance, e por isso não desce para 2. Nenhum consultor real foi consultado. |
| Tamanho do MVP | 3 | 3 | A conta foi de 12 para 14,5 dias com a importação da lista mestra e a lista de pessoas (`screens-review.md`). Fica abaixo de 15 dias, dentro de 3 semanas. |
| Encaixe no portfólio | 4 | 4 | Stack do core, espanhol no lançamento (`defaultLocale: es`) e cobrança pela Stripe em euros com cartão. O débito SEPA depende de uma conta da Stripe na UE, o que não tira ponto. |
| Potencial de receita | 5 | 5 | O preço caiu de US$ 39 para € 29 (US$ 31,61). Na Espanha, 12 meses dão US$ 379 (R$ 2.166) por empresa, US$ 284 (R$ 1.624) depois da comissão de 25%; o anual de € 290 dá US$ 316 (R$ 1.805). Tudo acima de US$ 200 (`pricing.md`). Não entrou expansão, porque nenhum item da seção "Expansão" tem preço de referência. |
| Operação enxuta | 3 | 3 | O fluxo do `kickoff.json` é autoatendimento, com cobrança automática e a importação da planilha dentro do produto. Ficam o pagamento mensal da comissão à mão (o core não tem Stripe Connect), o suporte por e-mail sobre o aceite do auditor e a garantia de 3 meses: de 3 a 5 horas por semana com 100 empresas. |
| **Total** | **25** | **25** | No corte; nenhum critério com 1. |

## Checagem da Decisão

- [x] founder-plan: Not yet. O único número que falha é a taxa de compra do painel (0 de 100, contra 25%); a
  checagem só reprova com "Incomplete" (`founder/business-plan.md`).
- [x] Margem por venda: US$ 20,56 por empresa e mês (65%), com comissão, Stripe, e-mail e Firebase; os US$ 41 fixos,
  Vercel Pro incluída, se pagam com 2 empresas (`founder/cfo.md`).
- [x] Nota: 25/35, sem critério com 1.
- [ ] "Sim" de quem decide: aprovação da coluna Decisão.

## Números

Câmbio: US$ 1 = R$ 5,71 em 2026-12-09
([brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)) e € 1 ≈ US$ 1,09
(`founder/cfo-sources.md`).

| Número | Espanha (lançamento) | Brasil (expansão 1) | Fonte |
| --- | --- | --- | --- |
| Preço | € 29 por mês, US$ 31,61 (R$ 180) | R$ 149, US$ 26,09 | `pricing.md` |
| Margem por venda | US$ 20,56 por mês (R$ 117) | US$ 17,95 (R$ 102) | `founder/cfo.md`, `founder/cfo-br.md` |
| Ponto de equilíbrio | 2 empresas pagantes | 3 empresas pagantes | idem |
| Ano 1 | lucro de US$ 1.009 (R$ 5.761) sobre US$ 2.308 (R$ 13.179) | US$ 406 (R$ 2.318) sobre US$ 1.304 (R$ 7.446) | idem |
| Caixa até se pagar | US$ 453 (R$ 2.587); volta no mês 10 | não volta no ano 1 | idem |
| CAC máximo | US$ 82 (R$ 468) | US$ 72 (R$ 411) | `seo.md` |

A rampa de 1 a 14 empresas no ano é chute: no painel de 100, ninguém comprou.

## Mercados

| Ordem | Mercado | Receita por cliente no 1º ano | Por quê |
| --- | --- | --- | --- |
| Lançamento | Espanha | US$ 379 (R$ 2.166); US$ 284 com comissão | 41.616 certificados, nenhum concorrente de autoatendimento barato em espanhol, preço dentro da faixa do painel |
| Expansão 1 | Brasil | US$ 313 (R$ 1.788); US$ 235 com comissão | 18.536 certificados e preço público de concorrentes; entra quando um consultor ou auditor brasileiro validar |
| Expansão 2 | México, Colômbia, Argentina e Chile | US$ 348 (R$ 1.987), a US$ 29 por mês, sem painel local | Mesmo idioma e produto da Espanha, cobrança em cartão |
| Expansão 3 | Portugal | US$ 379 (R$ 2.166), mesmo preço da Espanha | Pede revisão para pt-pt; MB WAY não faz cobrança recorrente |
| Tardia | EUA, Reino Unido, Canadá e Austrália | não calculada | Mercado cheio, com concorrentes que já pagam comissão a consultor |

Fonte: `market.md` e `pricing.md`.

## Riscos

1. **O consultor não indica.** Uma comissão de cerca de € 7,25 por mês por empresa pode não mover ninguém, e o
   painel desconfia dela. O que fazer: antes de começar o código, mandar a proposta de parceria a cinco
   consultores da rede da LRQA e do diretório da Advisera, e só seguir com pelo menos um aceitando testar. Se ninguém
   aceitar, a Aquisição desce para 2 e a ideia para 24; aí o eixo que poderia salvá-la é "como cobra", vendendo no
   atacado ao consultor (€ 19 por empresa, que ele revende no próprio pacote, `pricing.md`).
2. **O auditor não aceita o registro por link.** É a objeção de 63 dos 100 compradores. O que fazer: na mesma semana,
   mostrar a prévia do relatório (`screens/informe.png`) a um auditor de certificadora ou a um consultor que já
   acompanhou auditorias; a garantia de 3 meses só entra na oferta depois desse sim. A copy nunca promete que o
   auditor aceita.
3. **A planilha basta e ninguém troca.** O hábito apareceu em 36 dos 100. O que fazer: lançar com a página do modelo
   grátis da lista mestra e a campanha da transição para a ISO 9001:2026, medir downloads e testes nos primeiros 30
   dias depois do lançamento, e aplicar a regra dos 90 dias sem exceção.

## Se graduar

- **Repositório sugerido:** `versiona`.
- **O que o `/kickoff --specs` do fork recebe:** o `kickoff.json` com 6 entidades (Documento, Versão, Pessoa,
  Aprovação, Ciência de leitura, Indicação), 5 fluxos, 11 regras e 8 telas, em espanhol; a marca (cobalto `#2055E1`,
  Onest, raio `md`); a cobrança por assinatura mensal e anual pela Stripe; os recursos do core ligados (onboarding,
  cobrança, organizações, notificações, upload e e-mail); e os documentos gerados `PRODUCT.md`, `DOMAIN.md`,
  `SCREENS.md` e `DESIGN-PROMPT.md`, com os HTML das telas em `screens/`.
- **Antes do fork:** conferir a marca "Versiona" no TMview, no INPI e na WIPO e os perfis nas redes, o que o
  `/brand` deixou pendente.

## Expansão

Os itens da seção "Expansão" do `pricing.md`, todos fora do MVP, em ordem de prioridade:

1. **Plano do consultor**, com as pendências de todas as empresas num painel. É o que dá motivo ao consultor para
   usar o produto além da comissão; QMS2GO, ISO4docs e Conformio vendem isso em inglês.
2. **Pacote da transição para a ISO 9001:2026**, com os modelos dos procedimentos que mudam. Tem prazo (setembro de
   2029) e conversa com a campanha de lançamento.
3. **Importação assistida da pasta inteira, paga uma vez**, para quem tem centenas de documentos (31 de 100 citaram
   a migração).
4. **Módulo de não conformidades e ações corretivas**, para os 28 de 100 que querem um sistema só.
5. **Plano com várias plantas e mais editores**, sem pedido no painel.

## Regra dos 90 dias

Data-limite: 90 dias depois do lançamento sem nenhuma empresa pagante, o Versiona congela ou sai do ar, e o motivo
vira regra nova na política. A data entra no `outcome.md` quando o lançamento tiver dia marcado.
