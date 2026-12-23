# Resumo do plano: SingMyLove

O SingMyLove transforma a história de quem vai receber o presente numa canção: o comprador responde uma entrevista
curta, revisa a letra, ouve uma prévia de 30 segundos com o nome certo e paga para receber duas versões completas
numa página do presente, aberta por link ou QR. O público de entrada é o filho ou a filha adulta que presenteia a mãe
ou o pai, no Brasil (R$ 39,90) e nos EUA (US$ 19,99).

**Veredito do `compile.py`: Profitable.** Os três números por trás dele:

- **Margem por venda:** US$ 3,81 no Brasil (54%) e US$ 15,60 nos EUA (78%), já com a geração das prévias de quem não
  compra, a garantia de refazer ou devolver e a taxa da Stripe.
- **Equilíbrio:** cerca de 7 músicas por mês no Brasil e 2 nos EUA, com US$ 28 de custo fixo (Vercel Pro incluída).
- **Ano 1:** lucro operacional de US$ 2.247 sobre US$ 4.760 no Brasil e de US$ 9.539 sobre US$ 12.654 nos EUA, numa
  rampa estimada.

**Onde o painel e o conselho concordaram:** a trava é confiança num site novo, não preço (40 das 74 recusas do painel
completo), e o que fecha a venda é ouvir uma prévia com a própria história (55 de 100). O conselho pediu garantia
escrita de refazer ou devolver e licença comercial do modelo confirmada; as duas estão no plano. **Onde
discordaram:** o conselho viu o mercado de geradores como commodity (um voto "não investiria"), enquanto o painel
comprou em 26 de 100 casos quando viu preço local, prévia e garantia.

**Maior risco:** a receita por cliente no ano fica perto de US$ 23 nos EUA e US$ 8 no Brasil, porque ninguém mostrou
que o comprador volta. A resposta é o pacote de 3 músicas oferecido logo depois da primeira compra: com 15% dos
clientes dos EUA comprando, a média chega a cerca de US$ 29. O lançamento mede isso antes de qualquer gasto.

**Para começar:** US$ 48 de caixa (músicas de exemplo e testes de pronúncia) e US$ 28 por mês de infra. O primeiro
teste é a prévia grátis em português e em inglês, com 20 músicas de exemplo publicadas.

**Esta semana:** gerar as mesmas três histórias na API da ElevenLabs, no CustomSong e no Suno grátis e comparar a letra e a
pronúncia dos nomes. É o teste que falta para a diferença contra o substituto grátis deixar de ser hipótese.

Os compradores são simulados e os números são projeções; clientes reais e cotações reais confirmam ou derrubam
tudo isso. Não é orientação financeira, jurídica nem tributária.
