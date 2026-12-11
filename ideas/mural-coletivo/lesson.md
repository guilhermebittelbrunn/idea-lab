---
slug: mural-coletivo
nome: Ovacio (Mural Coletivo)
etapa: decide
veredito: kill
data: 2026-12-11
padroes: [ticket-baixo, substituto-gratis, copia-facil, mercado-cheio, sem-canal]
resumo: Uma nota no corte que depende de um plano sem comprador não aguenta a Decisão. O Ovacio passou a Triagem com 25 contando o plano de equipe; ele teve 1 comprador em 50, e a nota caiu para 23.
---

# Mural Coletivo: o mercado sem concorrente é mercado sem demanda medida

> **Etapa:** Triagem (`/triage`) · **Veredito:** pivot · 2026-12-10
>
> Mural de recados em pt e es tirou 23/35 por ter grátis por perto, ticket baixo e RH sem comprador provado; só passou em inglês (25/35), onde a categoria já tem preço e demanda, mas também concorrente forte.
>
> **Próximo passo:** a variante `ingles-primeiro` segue para o `/market`, que testa se o RH paga pela automação por planilha.

- **Por que falhou:** Demanda 3 (nenhum volume público de busca em pt e es, só o fato de a primeira página ser Canva e lista de frases); Disposição a pagar 3 (Padlet, Canva, WhatsApp e o Group Card Creator, grátis em pt e es, cobrem o mural; no painel, 7 de 20 passam por "já faço grátis"); Receita 3 (o avulso de R$ 19 vale uns US$ 4 por ocasião e só o plano de equipe, sem nenhum comprador no painel, sai de `ticket-baixo`).
- **Variantes testadas:** `ingles-primeiro` (onde vende, 25/35) passa no corte e segue; `so-equipe-rh` (quem paga, 23) não passa porque Feedz, Buk e Humand já trazem o mural de celebrações no plano de RH; `pacote-lider` (como cobra, 21) e `livro-despedida` (o que soma, 20) ficam no mesmo ticket baixo.
- **O que teria mudado o resultado:** um comprador de equipe provado (RH que paga o piloto) ou volume de busca em pt e es acima do dos concorrentes pagos em inglês; qualquer um dos dois levaria Disposição a pagar e Receita a 4 sem trocar de idioma.
- **Para a próxima ideia:** "sem concorrente pago em um idioma" é tão compatível com "sem demanda medida" quanto com "mercado aberto". Antes de apostar nesse vão, ache o sinal de que alguém paga, ou aceite que o mercado que já paga é também o mais cheio. E quando a receita vem de um plano que ninguém comprou, a nota de Receita é da parte provada (o avulso), não do plano.

## Decisão: Reprovada, nota 23 de 35 (mínimo 25), em 2026-12-11

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada · 2026-12-11
>
> Uma nota no corte que depende de um plano sem comprador não aguenta a Decisão. O Ovacio passou a Triagem com 25 contando o plano de equipe; ele teve 1 comprador em 50, e a nota caiu para 23.
>
> **Próximo passo:** a ideia só volta com um sinal real de compra do plano de equipe (lista de espera ou pré-venda com People Ops).

- **Por que falhou:** Potencial de receita caiu de 4 para 2. O plano de equipe de US$ 149 teve 1 comprador em 50 no
  painel em inglês (`market.md`), e a automação de aniversários que o justificava já existe em HuddleCard,
  BirthdayBot e no Gusto (`seo.md`). Sobrou o avulso: US$ 14 a 25 por cliente no ano. O plano de negócio saiu Not yet,
  com 20% de compra no painel.
- **Variantes testadas:** nenhuma nova; a Decisão não testa variantes (política, seção 7). As da Triagem estão no
  `variants.md`.
- **O que teria mudado o resultado:** dez inscrições de People Ops numa lista de espera ou uma pré-venda paga do plano
  de equipe, que devolveria a Receita a 4 e a nota a 25.
- **Para a próxima ideia:** se a Triagem aprova no corte graças a um plano que o painel ainda não comprou, trate o
  plano como hipótese desde o começo e procure o concorrente dele fora da categoria principal (loja de apps do Slack,
  módulo do sistema de RH) já na Triagem, não no SEO.
