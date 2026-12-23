---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-11
resumo: "Aprovada: nota 25 de 35 (mínimo 25), no limite. Songfinch tem 23.606 avaliações e há IA de música cobrando US$ 10 a US$ 25, mas o ticket real é de cerca de US$ 25 e só 3 de 20 compradores simulados comprariam."
---

# Triagem: Música de Presente

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: nota 25 de 35 (mínimo 25), no limite. Songfinch tem 23.606 avaliações e há IA de música cobrando
> US$ 10 a US$ 25, mas o ticket real é de cerca de US$ 25 e só 3 de 20 compradores simulados comprariam.
>
> **Próximo passo:** o Mercado escolhe o segmento e o país de entrada, testa a pergunta "por que pagar de novo no
> ano" e confere se a letra em português e em espanhol vence a dos concorrentes.

## Resultado
**Aprovada: nota 25 de 35 (mínimo 25).** A ideia passa raspando: demanda forte e loop de divulgação embutido, mas
o ticket de primeiro ano fica em torno de US$ 25 a US$ 38 e a diferença para o substituto grátis e para os
geradores pagos ainda é hipótese. Qualquer nota abaixo derruba a ideia; as notas 3 e 2 abaixo são as que o
Mercado e a Monetização precisam provar.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 5 | Songfinch tem 23.606 avaliações no Trustpilot, nota 4,5 ([Trustpilot](https://uk.trustpilot.com/review/songfinch.com?page=4), consulta em 2026-12-11), e há ao menos seis serviços de IA e artistas vendendo a mesma coisa. Microsoft LATAM e a Folha de Pernambuco publicam guias de presente com IA. | já é 5 |
| Disposição a pagar | 3 | Songfinch (US$ 179 a US$ 300), CustomSong (US$ 24,99), GiftSong (a partir de US$ 17,99) e Innovario (R$ 89) cobram; os clientes do Songfinch reclamam do preço. Teste do substituto grátis: o Suno grátis já não baixa música desde 2026-09-03 ([Suno](https://suno.com/pricing)), e o produto entrega a entrevista, o arquivo e a página no dia certo. Isso é argumento, não prova: não há teste lado a lado com CustomSong e FlowSong. No painel, 8 das 17 recusas são preço ou "faço grátis". | teste cego com 20 músicas (pt, es, en) contra CustomSong e FlowSong, e a prévia da música inteira, não de 30 segundos |
| Aquisição barata | 4 | Loop de produto: quem recebe abre a página e vê o convite para criar outra. A conversão dele não tem fonte. Cauda longa e vídeos de reação perto de Namorados, Mães e Natal são canais nomeados; os geradores em inglês já ocupam os termos em inglês. | uma medição do loop (quantos presentes abertos viram pedido) |
| Tamanho do MVP | 3 | Conta da [`core-stack.md`](../../.claude/core-stack.md): letra por modelo (1,5) + música por modelo, com espera da geração (1,5) + pedido e entrevista como recurso de domínio (1,5) + página pública do presente (1,5) + letra sincronizada (1) + entrega agendada, que o core não tem (2,5) + e-mail (0,5) + regras de plano e prévia (1) = 11 dias, nota 3. Sem entrega agendada e sem letra sincronizada, 7,5 dias, nota 4. O rascunho estimou 6 dias e esqueceu o agendador. Upload de fotos e cobrança já vêm no core. | tirar a entrega agendada e a letra sincronizada do primeiro corte |
| Encaixe no portfólio | 4 | Stack do core, pt-br, en e es, cobrança na Stripe em cartão. Pix só por convite para empresa no Brasil ([PAYMENTS.md](../../core/docs/PAYMENTS.md)); MB Way e OXXO ainda não conferidos. Sem app do portfólio no ar. | confirmar métodos locais na conta Stripe |
| Potencial de receita | 2 | Preço vezes frequência no primeiro ano, em dólar: a música com página custa US$ 29,99 mais ~US$ 8 em extras no rascunho, mas CustomSong cobra US$ 24,99 com página e QR, e o painel acha "caro demais" entre US$ 15 e US$ 30 na maior parte dos casos. Ticket realista de US$ 20 a US$ 30 (R$ 110 a R$ 165, câmbio aproximado de R$ 5,5, sem fonte consultada) no melhor mercado, o inglês. A segunda compra no ano tem uma única avaliação do Songfinch como sinal; o calendário de US$ 19,99 não tem fonte. Até US$ 30 vale 2. | fonte de recompra (pacote ou plano anual vendido a quem presenteia) ou ticket acima de US$ 30 com fonte |
| Operação enxuta | 4 | Geração, pagamento e entrega são automáticos. Horas por semana com 100 clientes pagantes: cerca de 3, com suporte por e-mail, reembolso de música ruim, correção de pronúncia e pedidos de exclusão de foto e dado. Moderação de pedido ("na voz de" artista, conteúdo ofensivo) é filtro automático, com revisão eventual. | |
| **Total** | **25/35** | Passa no corte, sem nota 1. | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições e 1 não investiria; média 4,7
- [x] Concorrente cobrando ou demanda de busca: CustomSong (US$ 24,99), GiftSong, musicmake.ai, Songfinch e Innovario cobram ([`founder/competitors.md`](founder/competitors.md))
- [x] MVP cabe no core em até 3 semanas: 11 dias pela conta acima
- [x] Área regulada: não se aplica (ver abaixo)

## Área regulada
Não se aplica pela lista da política (direito, saúde, finanças, apostas, dados sensíveis ou de menores). O produto
trata nomes, histórias e fotos de terceiros (quem recebe), que são dados pessoais comuns na LGPD e no GDPR, sem
categoria sensível. Duas obrigações para o MVP, sem pesquisa de norma nesta etapa: política de retenção e
exclusão de foto e história a pedido, e nada de dado de comprador para treinar modelo. Direito autoral de voz e
estilo: só modelo licenciado e bloqueio de pedido "na voz de" artista real. Se o `/market` incluir presente para
crianças, revisar.

## Conselho
2 investiriam com condições (Offers 5, Product 6) e 1 não investiria (Monopoly 3). Os três levantaram os mesmos
riscos: o quanto é difícil alcançar compradores sem verba, a posição de commodity diante dos geradores que já
vendem a mesma coisa e a qualidade da primeira audição (nome pronunciado errado, letra genérica). As condições
para seguir: um primeiro segmento com canal medido, garantia escrita de refazer ou devolver, uma frase de
diferença sobre o resultado e licença comercial e preço do modelo confirmados. Detalhe em
[`founder/board.md`](founder/board.md).

## Concorrentes
Quem cobra: Songfinch (humano, US$ 179 a US$ 300), Songifted (US$ 49), CustomSong e FlowSong (US$ 24,99),
GiftSong (a partir de US$ 17,99), musicmake.ai (US$ 9,99 por IA) e Innovario (R$ 89). Reclamação pública: preço e
formulário limitado no Songfinch. Nas páginas dos geradores por IA não li avaliações de clientes. Quem copia mais
rápido: CustomSong e musicmake.ai, que já têm páginas em português e espanhol.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| EUA, Reino Unido, Canadá, Austrália | inglês | Songfinch, CustomSong, FlowSong, GiftSong, musicmake.ai, Songifted | US$ 9,99 a US$ 49 por música por IA | 23.606 avaliações do Songfinch | [Trustpilot](https://uk.trustpilot.com/review/songfinch.com?page=4), [SimilarLabs](https://similarlabs.com/pt/p/customsong-ai-music-generator), 2026-12-11 |
| Brasil, Portugal | português | Innovario, músicos em Hotmart e Casamentos.com.br; CustomSong e musicmake.ai com páginas em pt | R$ 89 (cerca de US$ 16, câmbio aproximado); R$ 750 a R$ 2.500 em casamento | guias da Microsoft LATAM e da Folha de Pernambuco sobre presente com IA | [Asaas](https://www.asaas.com/000/c/n53itcfvlk9266d3), [Casamentos.com.br](https://www.casamentos.com.br/musica-de-casamento/cancao-de-presente--e360310), 2026-12-11 |
| México, Espanha, Colômbia, Argentina, Chile | espanhol | CustomSong, GiftSong e musicmake.ai com páginas em es; Hotmart (cerca de € 25) | cerca de € 25 (US$ 27, câmbio aproximado); Linio MX$ 339 (preço de nota de jornal, produto não confirmado) | sem volume público achado | [Hotmart](https://hotmart.com/es/marketplace/productos/regala-una-cancion-que-nunca-olvidara/I105976324G), [Time Out México](https://www.timeoutmexico.mx/ciudad-de-mexico/shopping/regalos-san-valentin-accesibles), 2026-12-11 |

Onde o concorrente principal não atua: nenhum dos geradores por IA tem serviço brasileiro pago em reais que
eu tenha achado além da Innovario, e a FlowSong é só em inglês. O que isso abre é português com preço e Pix; o
Pix pela Stripe depende de convite. O câmbio acima é aproximado e sem fonte; o `/monetize` confere.

## Compradores simulados
3 dos 20 comprariam (15%, teto, não previsão). Quem compra: quem decide por emoção e quem lembra na véspera. As
objeções mais repetidas: confiança em site novo e prazo (7), preço de US$ 20 a US$ 30 para uma música que se
ouve poucas vezes (6) e "faço de graça no Suno com o ChatGPT" (3). O que viraria um "não": prévia que emocione
com a história própria, preço da música completa perto de US$ 10, garantia de reembolso, avaliações reais e prazo
de entrega escrito. Faixa "pechincha" de US$ 3 a US$ 12; "caro demais" de US$ 15 a US$ 50, na maior parte de US$ 15 a
US$ 20. Detalhe em [`founder/panel-quick/results.md`](founder/panel-quick/results.md).

## Riscos para as próximas etapas
- **Mercado:** nomear um primeiro segmento com canal (casamento, Dia das Mães no Brasil, casal em inglês) e
  testar se a letra em português e espanhol é de fato melhor que a dos concorrentes.
- **Monetização:** a música por US$ 29,99 está acima do que o painel aceita; testar o plano de US$ 19,99 como
  principal e responder a "por que pagar de novo no ano" com fonte, antes de contar com o calendário.
- **Custo e licença:** confirmar o preço oficial da API de música (fontes de terceiros dão de US$ 0,15 a US$ 0,30
  por minuto) e os termos de uso comercial.
- **Garantia:** custo de refazer e de devolver dentro da margem.
