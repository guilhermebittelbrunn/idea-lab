---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-17
motivo: "Reprovada: nota 23 de 35 e área regulada; programa de TCC-I com janela de sono é função de tratamento, e as versões que saem da regra ficam em 22 e 23."
resumo: "Reprovada: nota 23 de 35 (mínimo 25). Terapia digital para insônia tende a ser dispositivo médico, e as versões que saem da regra perdem a janela de sono, que é o motivo de pagar. Painel: 0 de 20 comprariam à vista."
---

# Triagem: Sono em 6 Semanas

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-17
>
> Reprovada: nota 23 de 35 (mínimo 25). Terapia digital para insônia tende a ser dispositivo médico, e as versões
> que saem da regra perdem a janela de sono, que é o motivo de pagar. Painel: 0 de 20 comprariam à vista.
>
> **Próximo passo:** quem acompanha o board decide: descartar, lapidar e triar de novo, seguir mesmo assim ou seguir
> com a versão "profissional-bem-estar".

## Resultado
**Reprovada: nota 23 de 35 (mínimo 25).** Faltaram 2 pontos: Disposição a pagar, Tamanho do MVP, Potencial de receita e
Operação enxuta ficaram em 3 de 5, e a checagem de área regulada não passa. Nenhuma das seis versões
testadas passou (`variants.md`): a melhor, a `profissional-bem-estar`, também tem 23.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | 31,7% dos adultos das capitais com sintoma de insônia no Vigitel 2025 ([IstoÉ Dinheiro](https://istoedinheiro.com.br/saiba-como-melhorar-a-qualidade-do-sono), consulta em 2026-12-17); cerca de 14% de adultos espanhóis com insônia crônica ([Vozpópuli](https://www.vozpopuli.com/sanitatem/lo-dice-la-psicologia-el-14-de-los-espanoles-tiene-insomnio-pero-hay-una-terapia-alternativa-contra-las-pastillas.html)); programas pagos nos EUA. Sem volume de busca em espanhol. | Volume de busca em espanhol com fonte |
| Disposição a pagar | 3 | Concorrentes cobram (Vigilantes R$ 249 por ano, Sleep Reset US$ 230 a 300). Teste do substituto grátis: CBT-i Coach e apps de diário em espanhol são grátis; o que o produto faz a mais é a janela semanal e a triagem, em espanhol. Sem reclamações de cliente achadas. | Reclamações de clientes dos concorrentes; aval de um profissional que justifique o preço |
| Aquisição barata | 3 | Termos de cauda longa em espanhol e psicólogos como canal (a guia espanhola de 2026); mas sem acesso declarado a profissionais. | Um psicólogo do sono parceiro que indique |
| Tamanho do MVP | 3 | Conta da core-stack: triagem com regra (1,5) + diário e eficiência (2) + janela semanal (1,5) + 42 lições agendadas (2) + lembrete agendado (2,5) + link do profissional (1,5) = 11 dias, nota 3. Escrever e revisar as lições em dois idiomas não entra na conta e pesa no prazo. | Sem o link do profissional, 9,5 dias e nota 4 |
| Encaixe no portfólio | 4 | Stack do core, es e pt, cobrança pela Stripe (cartão; Bizum e OXXO como opção). Sem app do portfólio no ar. | |
| Potencial de receita | 3 | € 69 uma vez, cerca de US$ 79, mais manutenção de € 3,90 por mês durante alguns meses: de US$ 80 a US$ 100 no melhor mercado (Espanha ou EUA hispânico). O painel aceita até cerca de US$ 35 a 50 de uma vez; abaixo disso, a nota cai. Câmbio aproximado do pedido. | Assinatura mensal que o painel pediu e retém por mais de 6 meses |
| Operação enxuta | 3 | Com 100 clientes: suporte por e-mail de quem se sente pior nas semanas 1 a 3, revisão de conteúdo e perguntas de saúde, no total de algumas horas por semana. Passos manuais: e-mail de suporte, revisão do profissional. | Suporte reduzido por FAQ e pelo bloqueio da triagem |
| **Total** | **23/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições (5 e 5), 1 não investiria (3); média 4,3 de 10.
- [x] Concorrente cobrando ou demanda de busca: Vigilantes do Sono, R$ 249 por ano ([planos](https://vigilantesdosono.com/comecar/planos/)).
- [x] MVP cabe no core em até 3 semanas: 11 dias de construção, nota 3 (conta acima).
- [ ] Área regulada: não passa (ver abaixo).

## Área regulada
Saúde e dado sensível. O programa usa TCC-I e restrição de sono para tratar insônia; o pitch diz "não é tratamento",
mas a função faz isso, e a política (seção 8) não aceita variante que dependa de interpretar a regra a favor.

- **Brasil:** a RDC 657/2022 da Anvisa regula software como dispositivo médico e exclui software de bem-estar, definido como o que incentiva atividades saudáveis sem vínculo com tratamento de condição de saúde ([RDC 657/2022](https://antigo.anvisa.gov.br/documents/10181/5141677/RDC_657_2022_COMP.pdf/d2da154d-bd76-40ba-87ee-3d9baadb5dd3), consulta em 2026-12-17). Um programa que trata insônia está do lado de dentro, e o Vigilantes do Sono recebeu certificação da Anvisa para aplicar o tratamento ([Medicina S/A](https://medicinasa.com.br/vigilantes-sono-anvisa)); o registro 81915610002 que o site cita não foi conferido na base da Anvisa. A classificação exata depende da indicação declarada: confirmar com a Anvisa ou um consultor regulatório.
- **Europa:** pela MDCG 2019-11 do MDR, a finalidade declarada define se o software é dispositivo médico, e o software com finalidade terapêutica costuma cair em classe IIa ([MDCG 2019-11, Comissão Europeia](https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en), consulta em 2026-12-17; resumo por busca, a confirmar com especialista). Dado de saúde é categoria especial no GDPR, art. 9.
- **México:** o software é dispositivo médico quando se destina a diagnosticar, tratar ou aliviar doença; app de higiene do sono ou acompanhamento geral provavelmente fica fora ([rapath](https://rapath.github.io/mx/digital-health/samd-overview/), consultoria, consulta em 2026-12-17).
- **O produto não pode prometer:** tratar, curar ou melhorar insônia; substituir consulta; ser "terapia" sem registro.
- **Modelo de cobrança e canal:** a assinatura em si é permitida; indicação por profissional é canal permitido, mas o MVP original o usa para uma função de tratamento.
- **O MVP precisaria de:** decisão de enquadramento por especialista regulatório antes de cobrar, registro ou notificação onde a regra mandar, revisor clínico nomeado, consentimento explícito e política de dados.

## Conselho
2 investiriam com condições e 1 não investiria. Risco que os três levantaram: sem profissional do sono nomeado que
revise o conteúdo e a regra da janela, não há credibilidade nem segurança. Os dois que investiriam pedem garantia
de devolução, piloto com antes e depois, plano para a queda das semanas 1 a 3 e status regulatório resolvido. O que
não investiria não vê fosso: TCC-I é protocolo publicado e a pilha é copiável em semanas. Detalhe em `founder/board.md`.

## Concorrentes
Vigilantes do Sono (Brasil, R$ 249 por ano, com certificação da Anvisa e plataforma para médicos); Sleep Reset,
Stellar Sleep e SleepioRx nos EUA, só em inglês; CBT-i Coach grátis; apps de diário grátis em espanhol. Não achei
programa pago em espanhol com janela de sono. Não achei avaliações do Vigilantes. Detalhe em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Vigilantes do Sono | R$ 249 por ano (cerca de US$ 47) | 31,7% com sintoma de insônia | [planos](https://vigilantesdosono.com/comecar/planos/), [IstoÉ Dinheiro](https://istoedinheiro.com.br/saiba-como-melhorar-a-qualidade-do-sono) |
| Portugal | pt | Não apareceu | sem preço local achado | não pesquisado em número | |
| Espanha | es | Nenhum programa pago achado; apps de diário grátis | € 9,99 a € 19 por mês em software de psicólogo; € 69 do pitch (cerca de US$ 79) | cerca de 14% com insônia crônica; guia de TCC-I de 2026 | [Vozpópuli](https://www.vozpopuli.com/sanitatem/lo-dice-la-psicologia-el-14-de-los-espanoles-tiene-insomnio-pero-hay-una-terapia-alternativa-contra-las-pastillas.html), [Infocop](https://www.infocop.es/wp-content/uploads/2026/03/Guia-Practica-TCCIC.pdf) |
| México, Colômbia, Argentina e Chile | es | Nenhum achado nas lojas; apps de diário grátis | sem preço local achado | sem número | [App Store MX/AR](https://apps.apple.com/ar/app/sleepio/id1538191784) |
| EUA hispânico | es | Programas em inglês | US$ 60 a 300 | sem número | [TechCrunch](https://techcrunch.com/2024/02/06/stellar-sleep-app-chronic-insomnia) |

O Vigilantes não atua em espanhol. Isso abre o espanhol, mas a regulação vale lá também, e o MDR europeu é a regra
mais exigente.

## Compradores simulados
0 de 20 comprariam à vista. É teto, não previsão. As objeções: confiança (11 de 20: sem aval de médico ou profissional
do sono, sem avaliações, onde ficam os dados de saúde) e preço de uma vez (8 de 20: preferem mensal cancelável ou
garantia de devolução). Uma correção no painel: a primeira rodada leu a renda como anual em dólar por um erro de
formato no perfil e foi refeita com a renda corrigida; o resultado repetiu. Detalhe em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
Se a ideia seguir: o /market confirma se Portugal e o México têm demanda; o /monetize precisa testar assinatura mensal
no lugar de pagamento único; e antes de qualquer cobrança é preciso um parecer regulatório e um profissional do sono
nomeado.
