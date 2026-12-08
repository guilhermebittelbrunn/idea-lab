---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-08
motivo: A original ficou em 23/35 e a melhor variante (so-professor) também em 23/35 e com 2 pass do conselho, abaixo do corte de 25; o substituto grátis (caderno, WhatsApp, plano grátis de 5 alunos) cobre quem tem poucos alunos e o painel deu 0 de 20 compradores.
---

# Triagem: Aulas em Pacote

## Veredito

Kill. A ideia como escrita fecha em 23 de 35, dois pontos abaixo do corte. As quatro variantes ficaram entre 21 e 23, e a melhor, `so-professor`, perdeu no conselho (2 pass). Nenhum critério tem nota 1.

## Scorecard

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Sinais indiretos, todos consultados em 2026-12-08: o [MFIT Personal tem cerca de 22,3 mil avaliações no Google Play](https://appgoblin.info/apps/app.mfit.personal) (dado de terceiro) e 46 reclamações no [Reclame Aqui](https://www.reclameaqui.com.br/empresa/mfit-personal/) no primeiro semestre de 2026; o [Mercado Pago](https://www.mercadopago.com.br/blog/professores-particulares-turmas-planos-pagamentos-online) escreve um guia para professores particulares; páginas "Gestão para Aulas Particulares" no [Asaas](https://www.asaas.com/c/8w8k5zmb8jaih6u6). Procurei volume de busca e o número de professores particulares autônomos e não achei fonte pública. |
| Disposição a pagar | 3 | Quem cobra: MFIT (a partir de R$ 10,90 por mês), [Kayabyte](https://pt.wix.com/app-market/kayabyte-recurring-lessons-packs) (US$ 9,99 por mês), Studiio (R$ 49,90). Substituto grátis: caderno, planilha, WhatsApp e o plano grátis do Tecnofit, sem teto de alunos. O que o produto faz a mais: dá ao aluno ou aos pais um saldo que eles consultam sozinhos e monta a mensagem de renovação com o Pix. Isso sustenta o 3, mas o painel não aceitou a diferença (abaixo). |
| Aquisição barata | 3 | Canal nomeado: grupos de professores particulares e termos de cauda longa como "controle de aulas particulares" (não medi o volume). Loop do produto: o link vai a pais e alunos, que não são professores; loop fraco. |
| Tamanho do MVP | 4 | Alunos e pacotes (3) + regra de saldo e de falta (2) + página pública por link (1,5) + Pix estático e `wa.me` (1) + resumo do mês (1) + e-mail (0,5) = 9 dias, nota 4. O aviso de "restam 2 aulas" sai da própria rotina de registro, sem agendador. |
| Encaixe no portfólio | 4 | Core, pt-br e Brasil. Nenhum app do portfólio no ar. |
| Potencial de receita | 3 | R$ 19,90 por 12 meses dão R$ 238,80 no teto, e só paga quem passa de 5 alunos. Sem expansão com evidência. |
| Operação enxuta | 3 | A cobrança da assinatura é automática. Com 100 pagantes: dúvida de configuração (1 a 2 h por semana), pais que não abrem o link ou acham o saldo errado (1 h), reclamação de link vazado (cerca de 0,5 h). Cerca de 3 h por semana. A baixa do Pix é manual, feita pelo professor, e pesa contra. |
| **Total** | **23/35** | Corte: 25. |

## Gate A

- [x] Conselho não votou "pass" (maioria de PASS): 3 fund if, 0 pass; média 4,7 (Offers 5, Monopoly 3, Product 6).
- [x] Concorrente cobrando ou demanda de busca: MFIT, Kayabyte e Studiio cobram ([`competitors.md`](founder/competitors.md)).
- [x] MVP cabe no core em até 3 semanas: 9 dias.
- [x] Área regulada: dados de alunos menores (LGPD), com modelo, canal e promessa permitidos.

O gate A passa. A ideia reprova pela nota (23 de 35, corte de 25).

## Área regulada

Reforço escolar e aulas para crianças põem dados de menores no app (nome do aluno, nome e telefone dos pais).

- **Regra:** o art. 14 da LGPD exige que o tratamento de dados de crianças e adolescentes siga o melhor interesse deles, com consentimento de um dos pais ou do responsável (§1º), esforço razoável para verificar esse consentimento (§5º) e informação clara e acessível (§6º). A base legal aplicável é debatida: ver [Serpro](https://serpro.gov.br/lgpd/noticias/criancas-adolescentes-lgpd-lei-geral-protecao-de-dados-pessoais) e [Migalhas](https://www.migalhas.com.br/depeso/335550/criancas-e-adolescentes-na-lgpd--bases-legais-aplicaveis) (consultas em 2026-12-08). Não li o texto oficial no Planalto; o `/market` confere se a ideia seguir.
- **O que o produto não pode prometer:** conformidade com a LGPD por si só; quem decide o que coletar do aluno é o professor.
- **Modelo e canal:** cobrar o professor adulto, por assinatura, é permitido. Cobrar os pais pela página do aluno não entra no MVP.
- **O que o MVP precisa ter:** política de privacidade, só os dados necessários (primeiro nome do aluno e um contato do responsável), página do aluno com link por token difícil de adivinhar e que o professor consegue revogar, e exclusão de aluno e de conta. Personal trainer não coleta dado de saúde no MVP; se coletar, vira outra análise.

## Conselho

3 fund if (Offers 5, Monopoly 3, Product 6). Riscos que mais de um membro levantou: o professor precisa registrar cada aula e um saldo velho cria a discussão que devia acabar; o substituto grátis resolve para quem tem poucos alunos; sem fosso nem canal medido; a baixa do Pix é manual. Detalhe em [`founder/board.md`](founder/board.md).

## Concorrentes

No personal trainer o mercado está cheio: MFIT (cerca de 22 mil avaliações, a partir de R$ 10,90) e Tecnofit (grátis sem teto de alunos). No professor particular não há líder com nota pública: o iProfe não tem avaliações suficientes e o Kayabyte exige um site Wix. A lacuna é o saldo que o aluno vê, com cobrança de renovação, para professor. Quem copia mais rápido é quem já tem base: MFIT, Tecnofit ou iProfe. Detalhe em [`founder/competitors.md`](founder/competitors.md).

## Painel rápido

0 de 20 comprariam. O número é teto, não previsão, e o modelo tende a concordar demais, então um zero pesa. Motivos: hábito (13, o caderno, o WhatsApp ou um app atual resolve), preço (4), confiança (2), necessidade (1). Objeções mais repetidas: baixa do Pix manual (7 citaram), "fico no plano grátis de 5", "o aluno não abre link", "já uso MFIT ou Tecnofit" e medo de passar dados de alunos a um app novo. Preços (medianas, R$ por mês): barato demais 3,50; pechincha 9; caro 19; caro demais 35. Evidência de fora do painel para o mesmo ponto: o Tecnofit mantém plano grátis sem teto e o Kayabyte já limita o grátis em 5 alunos, porque o plano grátis é o padrão do mercado.

## Rodada de 2026-12-08: resposta à pergunta de descarte

A pessoa que acompanha o card respondeu com uma proposta nova, em vez de uma das três opções: a plataforma retém o dinheiro do orçamento e só repassa ao prestador depois que as duas partes concordam, como o Mercado Livre faz. Testei como a variante `pagamento-protegido` (detalhe e fontes no [`variants.md`](variants.md)): 19 de 35, abaixo da original. O veredito continua `kill`.

- Custódia de valor de terceiros é atividade de instituição de pagamento; só se contorna com o provedor autorizado segurando o valor, o que pede Stripe Connect, item "fora do core" sem contorno (Tamanho do MVP 1, 13,5 dias).
- Disputa e estorno pedem mediação humana (Operação 2).
- Não resolve a causa do kill: o ticket de quem vende aula continua baixo, e a garantia já existe em marketplaces com base própria (GetNinjas, Workana).
- Se a pessoa quiser seguir com essa direção, ela é outra ideia (pagamento com garantia para prestadores de serviço com orçamento) e deve entrar como card novo, com público e preço próprios, depois de ler o texto oficial do BCB sobre custódia.

## Riscos para as próximas etapas

A ideia morreu aqui. Para quem retomar: provar com professores reais que o saldo desatualizado é uma dor que eles pagam para resolver, registrar aula em um toque, baixa automática do Pix (que o painel pediu mais que qualquer outra coisa) e um corte de plano grátis acima de 5 alunos.
