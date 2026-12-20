---
etapa: triage
veredito: kill
nota: 24
data: 2026-12-20
motivo: O NoSongRequests Pro (US$ 10/mês) já faz o planejamento de casamento com lista de "não tocar" e QR; sem diferença provada além do idioma, Disposição a pagar fica em 2 e a nota em 24, um ponto abaixo do corte, e nenhuma versão alternativa passou.
resumo: "Reprovada: nota 24 de 35 (mínimo 25). O NoSongRequests Pro faz por US$ 10 o que a ideia vende por US$ 12, e 0 dos 20 compradores simulados compraria. Nenhuma das cinco versões alternativas passou."
---

# Triagem: Roteiro Musical

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-20
>
> Reprovada: nota 24 de 35 (mínimo 25). O NoSongRequests Pro faz por US$ 10 o que a ideia vende por US$ 12, e 0 dos 20 compradores simulados compraria. Nenhuma das cinco versões alternativas passou.
>
> **Próximo passo:** pergunta em aberto no card: descartar, lapidar e triar de novo (nota 24, sem lapidação anterior), seguir mesmo assim ou seguir com a versão "Brasil primeiro, cobrança por evento".

## Resultado

**Reprovada: nota 24 de 35 (mínimo 25).** Falta 1 ponto, e o critério que segura é Disposição a pagar (2 de 5): o rascunho apontava o SongBoard como o substituto grátis mais forte, mas a pesquisa achou um mais próximo, o NoSongRequests Pro, que custa US$ 10 e já tem modo de planejamento de casamento, lista de "não tocar" avisada no pedido e página de evento com logo. As quatro condições do gate A passam; o que reprova é a nota.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos: Vibo 2.0 tem 4,5 de 51 avaliações no iOS ([App Store](https://apps.apple.com/us/app/vibo-2-0/id1523045467)); o Casamentos.com.br lista cerca de 8.600 fornecedores de música ([Casamentos.com.br](https://www.casamentos.com.br/fornecedores), 2026-12-20); guia de perguntas ao DJ e questionário pronto em pt e es (fontes do `idea.md`). Sem volume de busca nem avaliação em texto. | Volume de busca com fonte em pt ou es; reclamações públicas de DJs sobre o processo atual |
| Disposição a pagar | 2 | Há concorrente cobrando, mas o teste do substituto grátis limita a 2: o SongBoard é grátis, o NoSongRequests Pro faz o fluxo por US$ 10 ([guia de casamentos](https://nosongrequests.com/weddings), 2026-12-20) e o BeatTribe começa em US$ 7 com espanhol ([AlternativeTo](https://alternativeto.net/software/beattribe/about/), 2026-12-20). O que o produto faz a mais (interface em pt/es, momentos de cada país) não está provado como ausente neles. Painel: 0 de 20 compram; 16 citam o hábito (WhatsApp, formulário) e 4 o preço. | Confirmar que o NoSongRequests e o BeatTribe não têm interface em pt e es completa; DJs reais pagando o produto; um recurso que eles não tenham |
| Aquisição barata | 3 | Canal nomeado e alcançável: diretórios com contato público (Casamentos.com.br, Bodas.com.mx) e o loop do link e do QR. O loop esbarra na objeção de 6 dos 20 compradores: não querem a marca de outro app na frente do cliente. | Taxa de resposta medida num diretório; versão em que o loop não ofenda o DJ |
| Tamanho do MVP | 4 | Evento pelo `/new-crud` (1,5) + página do cliente sem login (1,5) + página de pedidos do convidado (1,5) + fila do DJ com recarga (1) + QR e veto (0,5) + e-mail (0,5) + PDF (1,5) + calendário do mês (1) = 9 dias, nota 4 ([`core-stack.md`](../../.claude/core-stack.md)). Idiomas pt e es estão no core. | Cortar PDF e calendário levaria a 6,5 dias; a nota 5 pede até 5 |
| Encaixe no portfólio | 4 | Stack, idiomas (pt, en e es) e cobrança por cartão pela Stripe no core; Pix e Boleto no Brasil conforme o `PAYMENTS.md`. O OXXO não vale para assinatura ([Stripe](https://docs.stripe.com/payments/oxxo), 2026-12-20), então no México só o cartão. Nenhum app do portfólio no ar: 4 é o teto. | Não sobe |
| Potencial de receita | 4 | US$ 12 × 12 = US$ 144 (R$ 710) no primeiro ano, no Brasil e nos países de espanhol; sem expansão com evidência. O painel põe o limite de "caro demais" em US$ 12 a US$ 15 para 15 dos 20. | Preço por DJ acima de US$ 17 com evidência de que paga, ou pacote por equipe |
| Operação enxuta | 4 | Autoatendimento: cobrança pela Stripe, nada a produzir. Suporte por e-mail e a fila ao vivo na festa, que não pode cair: cerca de 3 horas por semana com 100 clientes (estimativa, sem fonte). | Não sobe com 100 clientes pagantes |
| **Total** | **24/35** | | |

## Checagem da Triagem

- [x] Conselho: a maioria não disse "não investiria": três investiriam com condições, nenhum disse não; média 4,7 de 10 (Offers 5, Monopoly 4, Product 5).
- [x] Concorrente cobrando ou demanda de busca: o Vibo cobra US$ 179/mês, o EMP DJ US$ 79 a 219 e o NoSongRequests US$ 10 ([planos](https://nosongrequests.com/weddings), 2026-12-20).
- [x] MVP cabe no core em até 3 semanas: 9 dias, sem item fora do core.
- [x] Área regulada: não se aplica.

## Área regulada

Não se aplica. O produto guarda nome e música; não coleta dado sensível nem de menores além do nome de uma debutante, que é dado do cliente do DJ.

## Conselho

Três investiriam, com condições; nenhum disse que não investiria. O risco que os três levantaram é o mesmo: o NoSongRequests Pro e o BeatTribe já fazem quase tudo a US$ 7 a US$ 10, e o produto não tem fosso contra cópia. Dois apontaram a aquisição sem vantagem pessoal. As condições (um país só, DJs reais usando o plano grátis, uma frase que diga o que o produto faz e eles não, preço que não dependa de ser barato) estão em `founder/board.md`.

## Concorrentes

Vibo (US$ 179/mês, app 2.0 em espanhol na App Store), EMP DJ (US$ 79 a 219), SongBoard (grátis ilimitado, Plus a US$ 49,99, inglês), NoSongRequests (US$ 10 Pro, US$ 100/ano; Elite para empresas de DJ), BeatTribe (a partir de US$ 7), DJ Planning Center (US$ 19,99 a 60), Gigbuilder e DJ Intelligence (US$ 25, CRM). Não achei avaliação pública com texto reclamando de nenhum deles. Detalhe em `founder/competitors.md`.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Nenhum app em português achado para repertório com o cliente; DJ Manager é CRM de gestão; EMP DJ e NoSongRequests atendem em inglês | R$ 59 = US$ 11,80 (câmbio R$ 5,008, [Suno](https://www.suno.com.br/analitica/moedas), 2026-10-07) | cerca de 8.600 fornecedores de música no Casamentos.com.br; evento de R$ 950 a R$ 20 mil | [B2B Stack](https://www.b2bstack.com.br/product/dj-manager), [Casamentos.com.br](https://www.casamentos.com.br/fornecedores), 2026-12-20 |
| México | es | Nenhuma plataforma local achada; Vibo 2.0 e BeatTribe listam espanhol | US$ 12 ≈ MXN 220 (câmbio não conferido); DJ cobra de MXN 5 mil a 25 mil por evento | guias de preço do [Cronoshare](https://www.cronoshare.com.mx/cuanto-cuesta/musica-boda); números repetidos em dezenas de cidades, pouco confiáveis | 2026-12-20 |
| Colômbia, Argentina, Espanha, Chile, Portugal | es, pt | não pesquisados um a um; os mesmos concorrentes de língua inglesa | não conferido | não conferido | |

O Vibo 2.0 e o BeatTribe listarem espanhol tira o espanhol da lista de mercados "vazios". O português (Brasil) é o único mercado sem concorrente achado, e é onde a ideia tem chance, mas o NoSongRequests funciona em qualquer país.

## Compradores simulados

0 de 20 comprariam (é teto, não previsão). As objeções mais repetidas: já resolvo com WhatsApp e formulário (16); o plano grátis de um evento já basta (8 citam); não quero a marca de outro app na frente do meu cliente (6); mensalidade não se paga com poucos eventos, prefiro pagar por evento (6); o sinal ruim da festa pode derrubar o QR (1). O que viraria um "não" em "sim": link com a marca do DJ, cobrança por evento, plano grátis com mais de um evento.

## Riscos para as próximas etapas

Se a ideia seguir (lapidada ou mesmo assim), o `/market` e o `/monetize` precisam confirmar primeiro: (1) a interface do NoSongRequests e do BeatTribe em português e espanhol; (2) se DJs reais pagam US$ 12 por mês ou só aceitam cobrança por evento; (3) a taxa de resposta nos diretórios de um país só.
