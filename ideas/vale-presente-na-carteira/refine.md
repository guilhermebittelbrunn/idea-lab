---
etapa: refine
data: 2026-12-23
resumo: "No ajuste, a melhor versão foi de 23 para 24 de 35: página de venda do vale com Pix direto ao negócio, sem passe na carteira e sem aviso agendado. O ponto a mais vem do MVP, que cai de 13,5 para 9,5 dias."
---

# Lapidação: Vale-Presente na Carteira

> **Etapa:** Triagem (`/triage`, lapidação) · 2026-12-23
>
> No ajuste, a melhor versão foi de 23 para 24 de 35: página de venda do vale com Pix direto ao negócio, sem passe na carteira e sem aviso agendado. O ponto a mais vem do MVP, que cai de 13,5 para 9,5 dias.
>
> **Próximo passo:** a triagem inteira roda de novo sobre a versão escolhida.

## Ponto de partida

A última triagem deu 23 de 35. Abaixo de 4 ficaram:

| Critério | Nota | O que faria subir |
| --- | --- | --- |
| Disposição a pagar | 2 | um negócio que pré-pague, ou a prova do que ele perde com vale usado duas vezes |
| Aquisição barata | 3 | acesso a donos ou um parceiro que distribua |
| Tamanho do MVP | 3 | cortar os passes e os avisos agendados |
| Operação enxuta | 3 | emissão ligada ao pagamento |

## Rodadas

Notas na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação. Consultas em 2026-12-23.

| Rodada | Versão | O que muda | Nota estimada | O que subiu e a fonte |
| --- | --- | --- | --- | --- |
| 1 | pagina-de-venda | o negócio ganha um link que vende o vale, com Pix na conta dele e sem comissão; saem a carteira e o aviso agendado | 4, 3, 3, 4, 4, 4, 2 = **24** | Disposição a pagar: [GIFITI](https://gifiti.com.br/vendedor) e [Gifty](https://gifty.lat/pt-br/precos) cobram pela venda online de vale. MVP: 9,5 dias pela [`core-stack.md`](../../.claude/core-stack.md). Operação cai para 2 pela conferência do Pix |
| 1 | app-nuvemshop | app para loja virtual, na loja de aplicativos da Nuvemshop, com saldo, carteira e aviso | 3, 3, 3, 2, 4, 4, 4 = **23** | Operação: o checkout da loja recebe sozinho. A [busca por "vale presente"](https://www.nuvemshop.com.br/loja-aplicativos-nuvem/busca?q=vale+presente) traz cinco apps, e só o [Gifty](https://www.nuvemshop.com.br/loja-aplicativos-nuvem/flowy-gifty) é vale-presente (4,8 em 43 avaliações). O MVP depende de integração fora do core |
| 1 | vale-loja | lojas de roupa, com vale-troca e vale-presente no mesmo saldo | 3, 2, 3, 4, 4, 4, 3 = **23** | MVP menor. A Nuvemshop já tem [crédito na loja](https://atendimento.nuvemshop.com.br/pt_BR/meios-de-pagamento/como-oferecer-credito-para-os-clientes-usarem-em-minha-loja-nuvemshop) e os PDVs emitem vale-troca |
| 2 | pagina-de-venda a R$ 99 | o preço do plano Profissional da GIFITI | **24** | Nada subiu. R$ 1.188 por ano passaria de US$ 200, mas nenhum negócio mostrou que paga 12 meses, e os compradores simulados já recusavam R$ 79 |
| 2 | pagina-de-venda com Pix confirmado sozinho | integração com um provedor de Pix | **24** | Operação sobe de 2 para 4 e o MVP cai de 4 para 2, por ser integração de terceiro |

A rodada 1 subiu 1 ponto e a rodada 2 não subiu nada, então o ajuste parou na segunda.

## Versão escolhida

`pagina-de-venda`. Em relação à ideia original:

- **Quem paga:** o mesmo dono de restaurante, spa, salão, estúdio ou loja.
- **O que soma:** uma página pública que vende o vale. O comprador paga no Pix do negócio e o negócio confirma.
- **Como cobra:** R$ 79 por mês, sem comissão por venda.
- **O que sai:** o passe na Apple Wallet e na Google Wallet e o aviso agendado de vencimento. A carteira já é vendida pelo
  [Passtastic](https://passtastic.io/en/product/gift-cards) por menos, e o aviso contrariava quem paga.

A versão continua um ponto abaixo do corte e perde o que a ideia tinha de próprio. Foi escolhida por ser a de maior nota.
