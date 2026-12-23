---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-22
motivo: "nota 23 de 35 (mínimo 25): agenda, planilha e quem vende já avisam de graça, ninguém no conselho investiria, 0 de 20 compradores simulados comprariam e nenhuma versão alternativa passou de 23"
resumo: "Reprovada: nota 23 de 35 (mínimo 25). O aviso já sai de graça, o pedido de preço não provou valer dinheiro e 0 de 20 compradores simulados comprariam. Nenhuma das cinco versões alternativas passou de 23."
---

# Triagem: Hora de Renovar

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-22
>
> Reprovada: nota 23 de 35 (mínimo 25). O aviso já sai de graça, o pedido de preço não provou valer dinheiro e 0 de 20 compradores simulados comprariam. Nenhuma das cinco versões alternativas passou de 23.
>
> **Próximo passo:** escolher no board entre lapidar e triar de novo (recomendado), descartar ou seguir mesmo assim.

## Resultado
**Reprovada: nota 23 de 35 (mínimo 25).** Faltaram 2 pontos, e o que mais pesa é a Disposição a pagar (2 de 5). A
checagem da Triagem também falha no conselho: os três disseram que não investiriam.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos: o [Renewal](https://apps.apple.com/gb/app/id1562164202) com 576 avaliações; contadores perguntando como controlar alvará no [Fórum Contábeis](https://www.contabeis.com.br/forum/Legaliza%C3%A7%C3%A3o%20de%20Empresas/415115/como-voces-controlam-vencimento-de-alvara-avcb-de-varios-clientes-ao-mesmo-tempo/); vários [vídeos de planilha de vencimentos](https://www.youtube.com/watch?v=njYWTmixwSE). Sem volume público de busca (consultas de 2026-12-22) | Volume de busca com fonte ou concorrente do mesmo público com milhares de avaliações |
| Disposição a pagar | 2 | Há quem cobre ([Expiry Manager](https://expirymanager.com/), US$ 4 por mês; Novoto, R$ 96,90 por ano), mas agenda, planilha e planos grátis entregam o aviso, e quem usa já pede preço pelo WhatsApp sem pagar. Não há fonte de perda em dinheiro que o app evite. Painel: 0 de 20 | Teste com pessoas reais em que o pedido de preço gera economia maior que a mensalidade |
| Aquisição barata | 3 | Canais nomeados: Fórum Contábeis, busca por planilha e o link enviado ao fornecedor. O link é um loop só no desenho: chega a vendedores, só no plano pago, e ninguém mediu resposta. A busca de planilha tem [Hashtag Treinamentos](https://www.hashtagtreinamentos.com/prazos-e-vencimentos-no-excel) e canais de vídeo | Fornecedores reais respondendo pela página e alguns criando conta; um contador que indique |
| Tamanho do MVP | 4 | Itens (1,5 dia) + pedidos e respostas (1) + regras de data (1,5) + agendador (2,5) + página do fornecedor (1,5) + dois e-mails (1) + link do WhatsApp (0,5) = 9,5 dias | Cortar o pedido de preço levaria perto de 5 dias, mas tiraria o diferencial |
| Encaixe no portfólio | 4 | Stack e idiomas do core, cobrança pela Stripe; nenhum app do portfólio no ar | É o teto enquanto o portfólio não tiver app no ar |
| Potencial de receita | 3 | Brasil, único mercado com canal nomeado: Casa e Empresa a R$ 19,90 são R$ 239 (US$ 42) no ano; Casa, US$ 21. Em inglês seriam US$ 108, sem canal com fonte. Sem expansão com evidência | Canal com fonte num mercado em dólar, ou preço testado acima de US$ 200 no ano |
| Operação enxuta | 4 | Autoatendimento, sem conteúdo nem conferência. Com 100 clientes, estimo 1 a 3 horas por semana de suporte por e-mail e entrega de avisos; o cadastro manual é do cliente | Cadastro que não gere dúvida de suporte, o que só o uso mostra |
| **Total** | **23/35** | | |

## Checagem da Triagem
- [ ] Conselho: falhou. 0 investiriam, 0 com condições, 3 não investiriam; média 3,7 de 10
- [x] Concorrente cobrando ou demanda de busca: Expiry Manager (US$ 4 por mês) e Novoto (R$ 96,90 por ano)
- [x] MVP cabe no core em até 3 semanas: 9,5 dias
- [x] Área regulada: não se aplica

## Área regulada
Não se aplica. O app não vende seguro nem recebe comissão, que no Brasil só pode ir para corretor habilitado
([Lei 4.594/1964](https://www.planalto.gov.br/ccivil_03/Leis/l4594.htm), consulta em 2026-12-22). Os dados guardados
são datas, valores e nomes de fornecedor, sem arquivo de documento, e seguem a LGPD e o GDPR como qualquer cadastro.

## Conselho
Ninguém investiria (notas 4, 3 e 4). Riscos que mais de um membro levantou:
- o fornecedor pode responder no próprio WhatsApp, e aí sobra um lembrete;
- cada item vence uma vez por ano ou menos, e o valor do cadastro demora meses;
- o aviso já existe de graça e há apps parecidos;
- não há canal comprometido até os primeiros 100 clientes;
- o público e os tipos de item são amplos demais para um diferencial só.

Detalhes em [`founder/board.md`](founder/board.md).

## Concorrentes
O mais próximo é o Expiry Manager (casa e trabalho, grátis até 12 itens, US$ 4 por mês), seguido de Novoto, ExpiNotif
e Kavvi (£2,49 uma vez). No Reino Unido o Renewal avisa e cota de graça. Para empresa há Lapsewise, MyRenewals,
Altantio e outros. Não achei app que gere pedido de preço aos fornecedores do próprio usuário. Também não achei
reclamações em volume contra os apps pequenos, que têm poucas avaliações. Detalhes em
[`founder/competitors.md`](founder/competitors.md).

## Mercados
Câmbio: US$ 1 = R$ 5,68 ([PTAX de 21/12/2026](https://www.piranot.com.br/2026/12/21/noticias/economia/dolar-ptax-fecha-em-r-56759-nesta-segunda-feira-21-12-2026-veja-a/)); 1 € = US$ 1,07 e 1 £ = US$ 1,27 (calculado da [tabela da Deco](https://www.deco.proteste.pt/investe/investimentos/mercados-moedas/moedas)); US$ 1 = 19,94 pesos mexicanos (Banco do México, citado na busca de 2026-12-22).

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Novoto, Gestor de Contratos, app MEI da Receita | R$ 96,90/ano (US$ 17) | fórum de contadores, vídeos de planilha | [Novoto](https://www.novoto.com.br/) |
| Portugal | pt | não achei local; apps europeus | €24,99/ano (US$ 27) | sem volume público; há consultas oficiais de seguro e inspeção | [Scadenzario](https://www.scadenzario.app/en/) |
| EUA | en | Expiry Manager, Lapsewise, ExpiryRegister | US$ 4 a US$ 29/mês | 49 avaliações do Expiration Reminder | [Lapsewise](https://www.lapsewise.com/) |
| Reino Unido | en | Renewal, MyRenewals, Kavvi | grátis; £2,49 (US$ 3) a £7/mês (US$ 9) | 576 avaliações do Renewal | [Renewal](https://apps.apple.com/gb/app/id1562164202) |
| Austrália | en | GetReminded, Manage My Renewals (loja da Xero) | grátis no GetReminded | sem volume público | [Xero](https://apps.xero.com/au/app/manage-my-renewals) |
| Canadá | en | os de web em inglês | US$ 4/mês | não achei fonte local | [Expiry Manager](https://expirymanager.com/) |
| Espanha | es | Altantio, FlotaFácil | 19 €/mês (US$ 20) | sem volume público | [Altantio](https://altantio.com/) |
| México | es | Mis Flotillas (só frota) | 599 MXN/mês (US$ 30) | sem volume público | [Mis Flotillas](https://misflotillas.com/) |
| Argentina | es | Viaria e Flotio (frota) | não levantado | sem volume público | [Flotio](https://flotio.com.ar/) |
| Colômbia e Chile | es | não achei local | não levantado | sem volume público | busca de 2026-12-22 |

O principal concorrente de casa e trabalho, o Expiry Manager, tem site em inglês. Isso deixa português e espanhol
menos disputados nesse recorte, mas o ExpiNotif já cobre os dois idiomas e os substitutos grátis valem em todos.

## Compradores simulados
0 de 20 comprariam (é teto, não previsão). Objeções que se repetem: a agenda do celular é de graça; corretor,
contador e certificadora já avisam; ninguém quer digitar tudo; o aviso por e-mail passa batido; o fornecedor
responderia no WhatsApp. O que viraria a resposta, para vários: aviso no WhatsApp e cadastro por foto, ambos fora do
core. Detalhes em [`founder/panel-quick/results.md`](founder/panel-quick/results.md).

## Riscos para as próximas etapas
Se a ideia andar, o `/market` e o `/monetize` precisam testar primeiro, com pessoas: se o fornecedor responde pela
página, quantos itens pagos um pequeno negócio tem por ano e quanto a comparação de preços economiza.
