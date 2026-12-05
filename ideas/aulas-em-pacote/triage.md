---
etapa: triage
veredito: kill
nota: 14
data: 2026-12-05
motivo: conselho com média 4,67 (abaixo de 5, conta como pass no gate A), demanda de busca sem fonte e só 2 de 20 compradores simulados pagariam
---

# Triagem: Aulas em Pacote

## Veredito
Kill. O conselho deu média 4,67, e a política trata média abaixo de 5 como "pass" no gate A. A nota é 14 de 25, abaixo do corte de 18, e o painel rápido mostra 10% de compra com o preço de R$ 19,90.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 2 | Nenhum dos cinco termos de busca tem volume em fonte pública; nada do problema apareceu em fórum indexado (`founder/demand.md`, consulta 2026-12-05). A dor existe como hipótese: o painel registrou que só quem passou de 15 alunos sente o problema. |
| Disposição a pagar | 3 | Há quem cobre: AulaMarcada Pro a R$ 29,90 por mês, Studiio a R$ 69,90, MFIT a partir de R$ 10,90 (`founder/competitors.md`). As reclamações achadas são fracas, no máximo uma avaliação por app. No painel, 2 de 20 compram. |
| Aquisição barata | 2 | Sem volume de busca confirmado, sem comunidade do nicho identificada e sem orçamento de anúncio. O conselho (Offers e Monopoly) apontou a distribuição como risco aberto. A página do aluno como canal é só hipótese. |
| Tamanho do MVP | 4 | CRUD, saldo, página pública por link e Pix copia e cola estático (BR Code), sem gateway nem confirmação de pagamento. Cabe no core em 1 a 2 semanas. É o único critério em que a ideia vai bem. |
| Encaixe no portfólio | 3 | Reaproveita a stack do core e o português do Brasil. O portfólio ainda não tem nenhum app (`ideas/PORTFOLIO.md`), então não existe mercado já atendido nem canal para reaproveitar. |
| **Total** | **14/25** | Nenhum critério com 1, mas abaixo de 18. |

## Gate A
- [ ] Conselho não votou "pass": três "fund if", notas 5, 3 e 6, média 4,67. Média abaixo de 5 conta como "pass" pela política. **Falha.**
- [x] Concorrente cobrando ou demanda de busca: AulaMarcada cobra R$ 29,90 por mês no plano Pro (https://aulamarcada.com, consulta 2026-12-05) e o Studiio cobra R$ 69,90 (https://apps.apple.com/br/app/id1639003423, consulta 2026-12-05). **Passa.**
- [x] MVP cabe no core em até 3 semanas: alunos, pacotes, aulas, página do aluno e BR Code estático; fora ficam agenda do aluno, videochamada, nota fiscal, app nativo e confirmação de Pix. Estimativa de 1 a 2 semanas. **Passa.**

## Conselho
Três "fund if" e nenhum "fund". O Product (6) gostou da página do aluno sem cadastro e do escopo enxuto. O Monopoly (3) viu um produto que se copia em semanas e disse que o voto vira PASS se as condições dele não se sustentarem. O Offers (5) mostrou que o concorrente real é o caderno com o WhatsApp, que custa zero.

Riscos que mais de um membro levantou:
- canal de aquisição indefinido para o primeiro lote de professores;
- substituto grátis e manual, e o grátis até 5 alunos igual ao da Wix;
- nada que impeça a cópia no mês seis;
- o saldo depende de o professor registrar cada aula;
- a renovação termina em duas costuras manuais (o aluno paga fora e o professor confere o Pix).

O resumo completo e a lista de condições estão em `founder/board.md`.

## Concorrentes
- **AulaMarcada** (direto): Pro a R$ 29,90 por mês ou R$ 299 por ano; grátis até 10 alunos e 30 aulas por mês. A página não cita saldo de pacote nem Pix. É a ameaça mais próxima: já cobre faltas, financeiro e WhatsApp, e o grátis dele é maior que o da ideia.
- **Studiio** (pilates): R$ 69,90 por mês, nota 4,8 em 250 avaliações, com controle de pacote e aviso de renovação. Reclamações: suporte ausente e erro em data de pagamento.
- **Apps de personal** (MFIT, Welltrainer, Mobitrainer, Trainer Connect, Tecnofit): de R$ 9,90 a R$ 97 por mês, com taxa de Pix de 1% a 2,59% nos que cobram o aluno. O foco é ficha de treino.
- **iProfe** e o app da Wix: cobrem alunos e pagamentos, ou créditos com plano grátis de 5 alunos. O preço do iProfe em reais não foi achado.
- **Substitutos:** planilha, caderno, WhatsApp e link do Asaas (Pix de R$ 1,08 a R$ 2,15 por cobrança), todos a custo zero.

Faixa de entrada: R$ 9,90 a R$ 69,90, mediana R$ 29,90. A hipótese de R$ 19,90 com alunos ilimitados fica abaixo dos planos ilimitados achados, o que não protege contra o grátis. Os preços de Welltrainer, Mobitrainer e Trainer Connect vêm de um comparativo editorial, sem abrir os sites. A lacuna que sobra é estreita: nenhum produto em português junta saldo por pacote para aula particular, página do aluno por link e renovação por Pix. Falta saber se o professor sente essa dor. Detalhes e fontes em `founder/competitors.md`.

## Painel rápido
**2 de 20 compram (10%)**, e isso é teto, não previsão. Quem compra tem mais de 15 alunos e já brigou por causa de saldo ou esqueceu uma renovação. Nenhum professor de idioma ou música compraria.

Objeções mais repetidas:
- caderno, planilha e WhatsApp já resolvem (14 de 18 que passam);
- R$ 19,90 pesa para quem ganha por aula (3 de 18);
- o aluno não abre link, ou o professor esquece de registrar a aula;
- o aluno paga o Pix fora do app e o professor ainda confere o extrato.

O que viraria um "não" em "sim": grátis até 10 ou 15 alunos, plano perto de R$ 10, registrar aula em um toque, e confirmação do Pix sem conferir o extrato. Os compradores simulados dizem que o preço "começa a ficar caro" entre R$ 12 e R$ 25, a maioria em R$ 15 a R$ 20; R$ 19,90 fica no limite.

## Riscos para as próximas etapas
Não há próximas etapas: a ideia está descartada. Se alguém reabrir, o `/market` e o `/monetize` precisam provar primeiro:
- que o professor com mais de 15 alunos existe em número suficiente e se alcança por um canal conhecido;
- que alguém paga por uma lista de espera ou pré-venda com preço visível;
- que o grátis maior que 5 alunos e o preço abaixo de R$ 20 ainda dão margem;
- que um subnicho (personal ou reforço) concentra os compradores, já que idioma e música não compraram no painel.
