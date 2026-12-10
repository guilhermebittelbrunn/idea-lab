---
resumo: Quatro variantes testadas. A melhor, ingles-primeiro, tira 25/35 e passa por pouco no corte e no gate A; a ideia original em pt e es tira 23/35 e fica abaixo. Pivot para o inglês, com Aquisição e fosso como risco.
---

# Variantes: Mural Coletivo

> **Etapa:** Triagem (`/triage`) · **Veredito:** pivot · 2026-12-10
>
> Quatro variantes testadas, uma por eixo. A melhor, `ingles-primeiro`, tira 25/35 e passa por pouco no corte e no gate A; a ideia original em pt e es tira 23/35 e fica abaixo.
>
> **Próximo passo:** o `/market` segue com a versão em inglês, e o primeiro teste dele é se a automação por planilha, a US$ 149, tem comprador entre 20 e 500 funcionários.

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | a ideia como está no idea.md (pt e es primeiro, avulso mais plano de equipe) | 23/35 | não |
| ingles-primeiro | onde vende | lança em inglês (EUA, Reino Unido, Canadá, Austrália) com o plano de equipe a US$ 149 | 25/35 | sim, no corte |
| so-equipe-rh | quem paga | só o RH paga, a US$ 220 a 280 por ano; o avulso fica grátis e vira o loop | 23/35 | não |
| pacote-lider | como cobra | pacote de 12 murais por ano para líderes, perto de R$ 149 | 21/35 | não |
| livro-despedida | o que soma | avulso a R$ 49 com PDF de livro e página de recebimento premium | 20/35 | não |

Notas em ordem: Demanda, Disposição a pagar, Aquisição, Tamanho do MVP, Encaixe, Receita, Operação.

- original: 3, 3, 4, 3, 4, 3, 3
- ingles-primeiro: 4, 4, 3, 3, 4, 4, 3
- so-equipe-rh: 3, 2, 3, 3, 4, 5, 3
- pacote-lider: 3, 2, 3, 4, 4, 2, 3
- livro-despedida: 3, 2, 3, 4, 4, 1, 3

## ingles-primeiro

**O que muda:** o produto é o mesmo e o primeiro mercado passa a ser o inglês. O Kudoboard cobra US$ 299 por ano no Business (até 50 funcionários) e só tem criação em massa e automação de marco no Enterprise, acima de 500 funcionários (consulta em 2026-12-10, `research/competitors-raw.md`). Um plano a US$ 149 com criação automática a partir da lista cobre o meio.

**Notas:**
- Demanda 4: Kudoboard com cerca de 1.015 avaliações na G2 e 707 na Capterra; GroupGreeting com 1.314 na G2 (resumo de busca). Em soma, mais de dois mil avaliadores, mas nenhum volume de busca público.
- Disposição a pagar 4: vários concorrentes cobram, e os clientes reclamam de taxa que sobe com contribuidores. O substituto grátis (WhatsApp, Padlet grátis com 3 murais) existe, e a diferença é a entrega agendada com revelação mais a criação automática por planilha, que nenhum substituto traz.
- Aquisição 3: a primeira página de "group card for coworker leaving" é do Kudoboard, Thankbox, GreetPool e GroupTogether; o loop é o mesmo dos concorrentes, sem número; os canais nomeados são G2 e Capterra, Slack e Teams (o Kudoboard só os tem nos planos Pro e Enterprise) e as feiras de RH.
- Tamanho do MVP 3: cerca de 13 dias (mural 2, página pública com foto 1,5, tarefa agendada 2,5, três e-mails 1,5, PDF 1,5, importar planilha 1,5, criação automática 2, moderação 0,5).
- Encaixe 4: core em inglês e cobrança por cartão na Stripe.
- Receita 4: US$ 149 por ano no primeiro ano de um plano, mais o avulso de US$ 7; âncoras: Kudoboard Business US$ 299, Bonusly US$ 1 a 3 por usuário por mês, Milliman com US$ 139,71 por funcionário por ano de reconhecimento nos EUA (dado de fornecedor).
- Operação 3: algumas horas por semana de suporte, planilhas com erro, entrega com falha e pedidos de remoção de dados.

**O que precisa ser verdade:** o RH de empresas de 20 a 500 pessoas paga pela automação a US$ 149; o Kudoboard não desce a automação de marco para o Business no próximo ano; o conselho (2 FUND IF, 1 PASS) mantém as condições de prova antes de construir.

## so-equipe-rh

Só o RH paga, a US$ 220 a 280 por ano. Receita sobe a 5. Disposição a pagar cai a 2: Feedz (a partir de R$ 380/mês), Buk e Humand já trazem calendário e mural de celebrações dentro do plano que a empresa paga, e no painel nenhum comprador de RH aceitou o plano de R$ 590. Sem avulso pago, o canal é só feira e diretório. Total 23, não passa.

## pacote-lider

Pacote de 12 murais por ano, perto de R$ 149 (cerca de US$ 27), para o líder que organiza um por mês. O painel tem um comprador desse tipo (P020, que pagaria perto de R$ 200 por ano). A receita fica em US$ 27 por cliente no ano, nota 2; é o mesmo ticket baixo, e Disposição a pagar fica em 2 porque o líder que organiza todo mês usa o grátis até 10 recados. Total 21, não passa.

## livro-despedida

Avulso a R$ 49 com PDF em formato de livro e página de recebimento premium. A receita por cliente (uma despedida por ano, uns US$ 9) fica em 1, e a Disposição a pagar em 2: o painel recusou R$ 19, e os preços "caro demais" ficaram entre R$ 35 e R$ 90 (R$ 49 fica acima da maioria). Total 20, não passa.

## Escolha

`ingles-primeiro` segue, por ter a maior nota (25/35) e passar no gate A: conselho com 2 FUND IF e 1 PASS, concorrente cobrando, MVP de 13 dias e nenhuma regra proibindo o modelo. A margem é de um ponto sobre o corte, e a nota depende de provar no `/market` que a automação a US$ 149 tem comprador. As outras três ficaram em 20 a 23.
