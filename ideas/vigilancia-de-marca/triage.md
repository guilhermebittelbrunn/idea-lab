---
etapa: triage
veredito: kill
nota: 22
data: 2026-12-11
motivo: Depois da lapidação, a versão de escritório fez 22 de 35: Nicio, Wallip e Monitor Brasil já vendem o mesmo a R$ 59 e o painel deu 5% de compra; nenhuma versão alternativa chegou a 25.
resumo: Reprovada: nota 22 de 35 (mínimo 25). Na versão de escritório, 19 de 20 compradores simulados não compram; os três concorrentes já cobram o mesmo preço e o INPI avisa de graça o andamento do processo.
---

# Triagem: Marca Vigiada (versão de escritório)

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-11
>
> Reprovada: nota 22 de 35 (mínimo 25). Na versão de escritório, 19 de 20 compradores simulados não compram; os três concorrentes já cobram o mesmo preço e o INPI avisa de graça o andamento do processo.
>
> **Próximo passo:** o board pergunta se descarta ou segue mesmo assim. Não há nova lapidação: a ideia já foi lapidada e não subiu.

## Resultado

**Reprovada: nota 22 de 35 (mínimo 25).** A triagem rodou inteira sobre a versão de escritório que a lapidação escolheu (contador, despachante e escritório pequeno; R$ 59 por mês até 50 marcas). Faltaram 3 pontos, nos critérios Disposição a pagar (2) e Aquisição barata (2). O conselho não barrou (2 investiriam com condições, 1 não), então o que reprova é a nota.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos com fonte: 505 mil pedidos em 2025 ([LexLegal](https://lexlegal.com.br/?p=55242)), prazo de 60 dias sem aviso do INPI ([Âmbito Jurídico](https://ambitojuridico.com.br/como-monitorar-minha-marca-registrada/)), exigência de mérito não cumprida em 60 dias arquiva o pedido sem recurso ([guia do INPI](https://www.gov.br/inpi/pt-br/servicos/marcas/arquivos/guia-basico/Guiabsicodemarcas.pdf)), três serviços vendendo a escritórios (consultados em 2026-12-10 e 2026-12-11). Sem volume de busca com fonte. | Volume de busca com fonte, ou número de escritórios que já pagam por vigilância. |
| Disposição a pagar | 2 | Há três concorrentes cobrando o mesmo público, mas o teste do substituto grátis falha: o Busca Web do INPI é grátis e a conferência à mão já é o hábito de 4 dos 20 compradores; o Nicio libera 10 marcas grátis. O produto não faz nada que eles não façam. Painel: 1 de 20 compra; "caro" na mediana em R$ 80 e "caro demais" em R$ 130 para quem já paga uma ferramenta, mas 9 de 20 não trocam por hábito e 7 por desconfiança. | Uma diferença medida em semanas reais da RPI (pedidos que Nicio e Wallip não acham) ou escritórios dizendo que pagam por ela. |
| Aquisição barata | 2 | Canal nomeado (comunidades de contadores e despachantes, indicação), mas nenhum escritório se comprometeu, os concorrentes já ocupam o termo de busca e 2 dos 20 compradores só assinam por indicação de colega. Sem loop. | Contadores comprometidos antes de construir, ou um termo com volume e primeira página fraca. |
| Tamanho do MVP | 3 | Conta da [`core-stack.md`](../../.claude/core-stack.md): organização com membros 1,5 + importação da carteira por planilha 2 + importar a RPI 3 + busca por semelhança 3 + tarefa agendada 2,5 + e-mails 1 + fila e prazos 1 + PDF mensal 1 = cerca de 15 dias úteis. Sem item fora do core. | Cortar o PDF e as exigências do MVP baixaria a menos de 10 dias; não muda o resto. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, Stripe com cartão e Pix; nenhum app do portfólio nesse mercado. | Já no máximo. |
| Potencial de receita | 4 | R$ 590 por ano no plano de 50 marcas com dois meses grátis (cerca de US$ 107) e R$ 1.290 no de 150 (cerca de US$ 235), pelo câmbio do `idea.md`; vale a faixa de US$ 80 a US$ 200. Expansão: o plano de 150 marcas. Os outros mercados ficam fora da conta. | Preço acima do piso de R$ 59, que o painel não sustenta. |
| Operação enxuta | 4 | Com 100 escritórios: cerca de 3 a 4 horas por semana (conferir a importação da RPI, falsos alertas, suporte de importação de planilha). Pagamento e envio automáticos. Passos manuais: corrigir o importador quando o INPI muda o XML; afinar a comparação; ajudar escritórios com planilha fora do formato. | Importação tolerante a formatos. |
| **Total** | **22/35** | | |

## Checagem da Triagem

- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições (Offers 4, Product 6), 1 não investiria (Monopoly 3); média 4,3 de 10.
- [x] Concorrente cobrando: Nicio (R$ 59 a R$ 1.190), Wallip (R$ 59,90 a R$ 329,90) e Monitor Brasil (R$ 59,90 a R$ 349,90), em 2026-12-10.
- [x] MVP cabe no core em até 3 semanas: cerca de 15 dias úteis pela conta da `core-stack.md`.
- [x] Área regulada: permitida com as condições abaixo.
- [ ] **Nota 25 ou mais:** 22. É o que reprova.

## Área regulada

Toca direito (OAB) pela proximidade com consultoria sobre oposição. O Provimento OAB 205/2021 proíbe a advogados a captação de clientela; por isso o app não indica advogado nem cobra comissão por indicação. Nesta versão o cliente do app é o próprio escritório, o que reduz o risco, mas contador que repassa vigilância a cliente fora do que o conselho de contabilidade permite fica por conferir. Não prometer "há colidência" nem chance de êxito. O MVP precisa de aviso de que o app mostra dado público e prazo e de que a decisão de opor é do titular ou do agente ou advogado dele. Cobrança (assinatura) e canal (comunidades, indicação) são permitidos.

## Conselho

2 investiriam com condições e 1 não investiria (`founder/board.md`). O que mais de um levantou: sem diferença sobre os três concorrentes, qualidade da comparação por som e grafia sem medida, canal sem compromisso de escritório. Product (6) aceita se a fila for medida em marcas reais e o MVP se reduzir à fila de oposição; Offers (4) pede uma diferença sentida, prova com carteira real e garantia; Monopoly (3) vê produto sem barreira contra cópia.

## Concorrentes

Os mesmos da triagem anterior (`founder/competitors.md`). Para escritório, Nicio, Wallip e Monitor Brasil cobram de R$ 59 a R$ 349,90 e já cruzam carteira. Novo nesta rodada: o INPI avisa de graça, por e-mail, os pedidos cadastrados em "Meus Pedidos" no Busca Web, o que torna o acompanhamento do próprio processo um substituto grátis ([guia do INPI](https://www.gov.br/inpi/pt-br/uso-estrategico-da-pi/inpi-para-empreender-e-inovar/pdfs-pi-em-novos-formatos/card-como-acompanhar-o-seu-pedido-no-inpi.pdf), 2026-12-11); e a vigilância semanal da RPI já vem embutida num pacote de registro de R$ 500 do Sebrae ([ficha](https://sebrae.com.br/Sebrae/Portal%20Sebrae/UFs/RR/Anexos/FICHA%20T%C3%89CNICA%20-%20CONSULTORIA%20EM%20GEST%C3%83O%20-%20REGISTRO%20DE%20MARCA.pdf), 2026-12-11).

## Mercados

Brasil é o único mercado com demanda e canal com fonte. Portugal, México e Espanha ficam como na triagem anterior: sem formato de dados confirmado, sem volume de demanda com número, e com alerta gratuito do EUIPO na Espanha. Inglês fica fora do lançamento. Preço de referência no Brasil: R$ 59 a R$ 330 por mês para escritório (US$ 11 a US$ 60).

## Compradores simulados

1 de 20 compraria (5%; é teto, não previsão): P005, contador que hoje confere a RPI à mão. Quem já paga ferramenta não troca por hábito (9 de 20); 7 desconfiam, têm medo de perder um prazo de 60 dias e só assinam por indicação de colega; 2 acham R$ 59 caro para poucas marcas; 1 não vê necessidade. O que viraria um não em sim: teste com a carteira real que ache o que a ferramenta atual perde, plano grátis até 20 marcas e poder cobrar a vigilância do cliente final.

## Riscos para as próximas etapas

Se o board mandar seguir: o `/market` precisa provar uma diferença sobre Nicio, Wallip e Monitor Brasil em semanas reais da RPI, achar escritórios dispostos a pagar antes de construir e dizer quanto custa chegar ao primeiro cliente; o `/monetize` precisa testar plano grátis até 20 marcas e a revenda ao cliente final.
