---
etapa: triage
veredito: kill
nota: 24
data: 2026-12-20
motivo: Nota 24 de 35, um ponto abaixo do corte; Disposição a pagar, Aquisição e Operação ficam em 3, só 2 de 20 compradores simulados comprariam, e nenhuma versão alternativa passou de 24.
resumo: "Reprovada: nota 24 de 35 (mínimo 25). O buffet tem dor com fonte, mas só 2 de 20 compradores simulados comprariam e o grátis e o sistema que o buffet já paga cobrem o núcleo; nenhuma versão alternativa passou."
---

# Triagem: Lista do Buffet

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-20
>
> Reprovada: nota 24 de 35 (mínimo 25). O buffet tem dor com fonte, mas só 2 de 20 compradores simulados comprariam e o grátis e o sistema que o buffet já paga cobrem o núcleo; nenhuma versão alternativa passou.
>
> **Próximo passo:** pergunta no card: descartar, ajustar a ideia e triar de novo (recomendado, nota 24), seguir mesmo assim ou seguir com a versão alternativa.

## Resultado
**Reprovada: nota 24 de 35 (mínimo 25).** Falta 1 ponto. Disposição a pagar, Aquisição barata e Operação enxuta ficaram em 3, e a checagem da Triagem passou inteira. As cinco versões alternativas ficaram entre 22 e 24, então nenhuma chega ao corte.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos com fonte: reclamações de excedente e de lista errada no Reclame Aqui, cláusula de excedente em contrato modelo ([Rocket Lawyer](https://www.rocketlawyer.com/br/pt/empresas-e-negocios/eventos/documento/contrato-prestacao-servicos-buffet)), e o aviso da Profeco sobre cobrança de convidado extra no México. Sem volume de busca nem concorrente com centenas de avaliações. | Avaliações da Oniplataforma ou do Buffet Mais nas lojas, ou volume de busca por "lista de convidados buffet". |
| Disposição a pagar | 3 | A Oniplataforma Pro cobra R$ 399 e o BuffetFlow R$ 69,90 a R$ 289,90, então há quem pague por software de buffet. Teste do substituto grátis: o Vindo já gera a lista em PDF para a portaria, e o que o produto faz a mais (contar pela regra do pacote, aviso de excesso, fechamento aprovado) não tem sinal de que o buffet pague. No painel, 10 de 20 aceitam R$ 79 como "caro, mas compraria", mas só 2 compram. | Um buffet que pague por pré-venda, ou prova de quanto o excedente disputado custa por mês. |
| Aquisição barata | 3 | Canal nomeado e alcançável: Google Maps e Reclame Aqui, abordagem direta. O loop da família é fraco: só chega a outro buffet se um dono for convidado. Sem acesso a buffets nem associação. | Uma associação, um grupo ou um parceiro de buffets com acesso comprovado; ou um loop em que a família escolhe o buffet. |
| Tamanho do MVP | 4 | Festa e pacote (1,5) + regra de contagem (2) + página pública de confirmação (1,5) + lista da portaria (1,5) + página do fechamento com aprovação (1,5) + dois e-mails (1) + `wa.me` (0,5) = 9,5 dias, nota 4 pela [`core-stack.md`](../../.claude/core-stack.md). | Cortar para até 5 dias (sem o fechamento ou sem o e-mail). |
| Encaixe no portfólio | 4 | Stack do core, pt-br e es, cobrança pela Stripe (cartão e Pix no Brasil), sem app do portfólio no ar. | Nota máxima enquanto o portfólio não tiver app no ar. |
| Potencial de receita | 4 | R$ 79 por mês durante 12 meses = R$ 948 (US$ 189 a R$ 5,008 por dólar, câmbio de 2026-10-07 da [Suno](https://www.suno.com.br/analitica/moedas); não conferi o do dia). Melhor mercado: Brasil. México e Espanha entram só como hipótese, sem preço local com fonte. | Preço acima de R$ 79 aceito por buffets reais (mais de US$ 200 no ano pedem cerca de R$ 84 por mês). |
| Operação enxuta | 3 | Com 100 clientes, estimo de 4 a 8 horas por semana: configurar a regra do pacote de cada buffet, suporte a recepcionista na festa de fim de semana (horário fora do comercial) e disputa em que a família contesta o fechamento. Passo manual do fluxo: a configuração do pacote e o suporte no dia da festa. | Configuração do pacote por modelos prontos e suporte só por e-mail. |
| **Total** | **24/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 3 investiriam com condições, 0 não investiriam, média 5 de 10.
- [x] Concorrente cobrando ou demanda de busca: Oniplataforma Pro a R$ 399 por mês ([site](https://oniplataforma.com.br/sistema-para-buffet-infantil/), 2026-12-20).
- [x] MVP cabe no core em até 3 semanas: 9,5 dias.
- [x] Área regulada: dado de criança (nome e idade) entra; o modelo, o canal e a promessa são permitidos com os cuidados abaixo.

## Área regulada
Aplica-se: o produto guarda nome e idade de crianças, que vêm dos pais por um link.

- **LGPD, art. 14:** dado de criança é tratado no melhor interesse dela, e o consentimento específico e em destaque vem de ao menos um dos pais ou do responsável; o § 3º dispensa o consentimento quando a coleta é necessária para contatar os pais ou proteger a criança ([ANPD e comentários, consulta em 2026-12-20](https://www.machadomeyer.com.br/inteligencia-juridica/direito-digital-e-protecao-de-dados/nova-regra-de-tratamento-de-dados-de-criancas-e-adolescentes)). Não confirmei o texto do enunciado da ANPD sobre as demais bases legais; precisa de checagem no site oficial antes do MVP.
- **Mercado mexicano:** o contrato de salão infantil é de adesão, registrado na Profeco pela NOM-174-SCFI-2007 ([El Imparcial](https://www.elimparcial.com/dinero/2025/07/05/cuidado-con-los-salones-infantiles-profeco-alerta-sobre-contratos-enganosos-y-costos-ocultos/), 2026-12-20). A regra de dados de menores no México (LFPDPPP) não foi pesquisada.
- **Não pode prometer:** que o aceite da família vale como prova contra contestação no Procon; não achei fonte para isso.
- **Cobrança e canal:** assinatura do buffet e abordagem direta são permitidas.
- **O MVP precisa de:** aviso de privacidade na página da família, consentimento do responsável por convidado menor, só idade (sem sobrenome nem foto) e exclusão dos dados da festa sob pedido.

## Conselho
3 investiriam com condições, 0 não investiriam (média 5 de 10). Os três levantaram o mesmo risco: o fechamento aprovado não está provado como o que faz o buffet pagar, e sem isso a diferença é preço, o que a Oniplataforma ou o Buffet Mais copiam em semanas. Também pesa o fato de não haver acesso a buffets. Memos em `founder/board/`.

## Concorrentes
Oniplataforma Pro R$ 399 (convite, portaria, cadastro de quem chega sem confirmar), BuffetFlow de R$ 69,90 a R$ 289,90 (sem convidados), Buffet Mais e Buffetmax sem preço público, e o Vindo grátis com lista em PDF. A reclamação nos casos achados é contra o buffet, não contra o software. Tabela completa em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | português | Oniplataforma, Buffet Mais, Buffetmax, BuffetFlow | R$ 399 (US$ 79,67) o Pro; R$ 69,90 (US$ 13,96) o mais barato | reclamações de excedente no Reclame Aqui; contrato com excedente | [Oniplataforma](https://oniplataforma.com.br/sistema-para-buffet-infantil/), [Reclame Aqui](https://www.reclameaqui.com.br/kids-kingdom/cobranca-indevida-de-excedente-e-reembolso-nao-efetuado-numeros-da-lista-nao-estava-correto_pcRt83Uy7KV5xFWr/) |
| México | espanhol | nenhum sistema local com lista achado; Event Control e genéricos | sem preço por criança extra achado | Profeco alerta para cobrança de convidado extra e contrato registrado | [El Imparcial](https://www.elimparcial.com/dinero/2025/07/05/cuidado-con-los-salones-infantiles-profeco-alerta-sobre-contratos-enganosos-y-costos-ocultos/) |
| Espanha e Colômbia | espanhol | não pesquisados a fundo | sem fonte | sem fonte | |
| Portugal | português | não pesquisado | sem fonte | sem fonte | |
| EUA, Reino Unido, Canadá e Austrália | inglês | ROLLER, Omnify, Aluvii (reserva de salão com lista) | ver o `idea.md` | já atendido | [ROLLER](https://www.roller.software/blog/party-guest-list) |

Onde a Oniplataforma não atua (fora do Brasil), o México é uma abertura, mas sem preço de excedente por criança com fonte e sem concorrente cobrando, não sustenta Disposição a pagar. O equivalente do Pix lá é o cartão e o OXXO pela Stripe, o que não muda o diferencial: o fechamento não depende de meio de pagamento.

## Compradores simulados
2 dos 20 comprariam (10%, teto, não previsão). Compram: um buffet médio com recepção caótica e um grande que já teve reclamação pública de excedente. Os 11 que passaram por hábito (planilha, papel, WhatsApp ou o sistema que já pagam), 4 por desconfiança com dado de criança e 2 por preço repetem as objeções: já tenho sistema e não quero outra mensalidade (pediram integração ou exportação), a família não vai abrir mais um link nem aprovar nada na saída, a recepção não usa celular na porta com a fila andando, e o buffet pequeno (0 de 9 comprariam) acha R$ 79 caro. Preço do painel: mediana de R$ 74,50 para "caro, mas compraria" e de R$ 119,50 para "caro demais".

## Riscos para as próximas etapas
- Antes de qualquer construção: um buffet que confirme, em palavras, que paga pelo fechamento aprovado, e uma lista de buffets com fonte.
- O buffet que já paga um sistema pede integração ou exportação; o complemento sem integração vira digitação dupla.
- A aprovação da família na saída é a aposta do produto e é a objeção mais citada.
- O nome visível e o espanhol só entram se a ideia seguir; o espanhol precisa antes de preço de excedente por criança com fonte.
