---
resumo: "Reprovada: quatro versões alternativas e uma combinada foram testadas; a melhor, lista de espera em inglês, chega a 22 de 35, abaixo do mínimo de 25. Nenhuma passou."
---

# Variantes: Horário Vago

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-25
>
> Reprovada: quatro versões alternativas e uma combinada foram testadas; a melhor, lista de espera em inglês, chega a 22 de 35, abaixo do mínimo de 25. Nenhuma passou.
>
> **Próximo passo:** o card pergunta se descarta, ajusta a ideia e tria de novo (recomendado), segue mesmo assim ou segue com a versão alternativa.

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | a ideia como está no idea.md | 20 de 35 | não |
| so-quadras | quem paga | só arenas e quadras | 20 de 35 | não |
| eua-en | onde vende | marketplace numa cidade dos EUA, em inglês | 20 de 35 | não |
| taxa-de-reserva | como cobra | o consumidor paga R$ 10 para reservar; o negócio não paga | 19 de 35 | não |
| lista-de-espera | o que soma | sem marketplace: lista de espera dos clientes do próprio negócio | 22 de 35 | não |
| lista-de-espera-en | combinada: o que soma + onde vende | a lista de espera vendida em inglês, US$ 15 por mês | 22 de 35 | não |

Notas na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação.

## so-quadras (20)
3, 2, 2, 3, 4, 4, 2. A Partiu Play cobra R$ 139,90 por um sistema inteiro de quadra com cupom para horário ocioso
([página](https://www.partiuplay.com.br/software-para-aluguel-de-quadras), 2026-12-23) e o
[Atacante](https://atacante.app/sistema-para-society/) anuncia campanhas para horário vazio (2026-12-25): quem quer o
recurso já o tem no sistema. Nenhum dos 5 donos de quadra simulados compraria. Precisa ser verdade: arenas que topem
publicar num lugar fora do sistema delas.

## eua-en (20)
3, 2, 2, 3, 4, 4, 2. Preço em dólar não muda o problema dos dois lados. Booksy, Fresha, Treatwell e
[GlossGenius](https://glossgenius.com/blog/salon-waitlist-software) já cobrem (2026-12-25), e o Lately tem 11
avaliações em Los Angeles. Receita fica em 4 (US$ 15 x 12 = US$ 180, R$ 1.019): uma função só não sustenta mais que a
agenda inteira da Fresha, a US$ 19,95. Precisa ser verdade: alguém em campo na cidade.

## taxa-de-reserva (19)
3, 2, 3, 3, 4, 2, 2. O negócio entra sem pagar, o que facilita a adesão (Aquisição 3), e a taxa serve de sinal, o
pedido mais repetido no painel. Quem paga passa a ser o consumidor, e não achei produto que cobre isso no Brasil.
Receita: seis reservas por ano = R$ 60 (US$ 10,59). Precisa ser verdade: consumidor pagar para pegar um desconto.

## lista-de-espera (22)
3, 2, 3, 3, 4, 3, 4. Sem marketplace, não há dois lados para encher nem venda por cidade (Operação 4, Aquisição 3 pelo
link que o negócio manda aos clientes). A Disposição a pagar fica em 2: o WhatsApp à mão faz o mesmo, sem sinal que
chegue ao negócio (exigiria Stripe Connect). A R$ 29 por mês, são R$ 348 (US$ 61) no ano. Precisa ser verdade: donos
que pagam para não mandar mensagem à mão.

## lista-de-espera-en (22)
3, 2, 2, 3, 4, 4, 4. A mesma ferramenta nos EUA, Reino Unido, Canadá e Austrália, a US$ 15 por mês (US$ 180, R$ 1.019).
A receita sobe, mas o canal cai: a busca é ocupada por blogs de fornecedores, a função vem dentro do Square Plus,
GlossGenius, Booksy e Fresha, há um app avulso a
[US$ 3,99](https://apps.apple.com/us/app/stylist-waitlist/id6463494974) e um anunciado como grátis pela Appointify
([página](https://www.appointify.com/hair-salon-waitlist.html), 2026-12-25). Sem SMS, fora do core, o aviso é mais
lento que o dos concorrentes. O conselho rodou de novo só para esta versão: os três não investiriam (3, 3 e 4).

## Escolha
Nenhuma passou. A melhor é `lista-de-espera-en` (empata em 22 com `lista-de-espera`, com a mesma Operação e mais
Receita), 3 pontos abaixo do corte e reprovada também pelo conselho. As duas de lista de espera melhoram a Operação e
esbarram no mesmo ponto: o que entregam já sai de graça ou vem dentro da agenda.
