---
etapa: triage
veredito: kill
nota: 24
data: 2026-12-20
motivo: Mesmo lapidada (Brasil, cobrança por evento, histórico do DJ), a nota fica em 24 de 35: NoSongRequests Pro, BeatTribe, Check Cherry e Planpage já cobram por momentos e lista de "não tocar", e o idioma não é diferença provada, então Disposição a pagar segue em 2.
resumo: "Reprovada de novo depois da lapidação: nota 24 de 35 (mínimo 25). O BeatTribe lista português e espanhol e há mais concorrentes com momentos e lista de não tocar do que o rascunho conhecia; Disposição a pagar não sai de 2."
---

# Triagem: Roteiro Musical

> **Etapa:** Triagem (`/triage`, depois da lapidação) · **Resultado:** Reprovada · 2026-12-20
>
> Reprovada de novo depois da lapidação: nota 24 de 35 (mínimo 25). O BeatTribe lista português e espanhol e há mais concorrentes com momentos e lista de não tocar do que o rascunho conhecia; Disposição a pagar não sai de 2.
>
> **Próximo passo:** pergunta em aberto no card: descartar ou seguir mesmo assim. A lapidação já foi usada (`refine.md`) e só roda de novo com fato novo.

## Resultado

**Reprovada: nota 24 de 35 (mínimo 25).** A versão lapidada (Brasil, português, R$ 20 por evento, histórico do DJ) tem a mesma nota da original. Falta 1 ponto, em Disposição a pagar (2 de 5): o NoSongRequests Pro (US$ 10 por mês), o BeatTribe (a partir de US$ 7) e, em inglês, o Check Cherry e o Planpage já entregam momentos, lista de "não tocar" e pedido de convidados, e o SongBoard dá o planejamento grátis. O português da interface não está provado como ausência. As quatro condições do gate A passam.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos (mesmos da triagem anterior; a rodada de lapidação não achou volume de busca nem reclamação): Vibo 2.0 tem 4,5 de 51 avaliações no iOS ([App Store](https://apps.apple.com/us/app/vibo-2-0/id1523045467)); o Casamentos.com.br lista cerca de 8.600 fornecedores de música ([Casamentos.com.br](https://www.casamentos.com.br/fornecedores), 2026-12-20); guia de perguntas ao DJ e questionário pronto em pt e es (fontes do `idea.md`). Sem volume de busca nem avaliação em texto. | Volume de busca com fonte em pt ou es; reclamações públicas de DJs sobre o processo atual |
| Disposição a pagar | 2 | Há concorrente cobrando, mas o teste do substituto grátis limita a 2: o SongBoard é grátis, o NoSongRequests Pro faz o fluxo por US$ 10 ([guia de casamentos](https://nosongrequests.com/weddings), 2026-12-20) e o BeatTribe começa em US$ 7 com espanhol ([AlternativeTo](https://alternativeto.net/software/beattribe/about/), 2026-12-20). Check Cherry e Planpage têm momentos e lista de "não tocar" ([Check Cherry](https://www.checkcherry.com/dj-song-list-software), [Planpage](https://intercom.help/planpage/en/articles/15415194-song-lists-overview), 2026-12-20). O BeatTribe lista português e espanhol ([AlternativeTo](https://alternativeto.net/software/beattribe/about/), 2026-12-20), e o site do NoSongRequests devolveu 403, sem língua confirmada. O que o produto faz a mais (histórico do DJ) só existe depois de meses de uso. Painel da rodada anterior, com a ideia original: 0 de 20 compram; 16 citam o hábito (WhatsApp, formulário) e 4 o preço. | Confirmar no site oficial que o NoSongRequests e o BeatTribe não têm interface completa em português; DJs reais pagando o produto; um recurso que eles não tenham |
| Aquisição barata | 3 | Canal nomeado e alcançável: diretórios com contato público (Casamentos.com.br, Bodas.com.mx) e o loop do link e do QR. O loop esbarra na objeção de 6 dos 20 compradores: não querem a marca de outro app na frente do cliente. | Taxa de resposta medida num diretório; versão em que o loop não ofenda o DJ |
| Tamanho do MVP | 4 | Evento pelo `/new-crud` (1,5) + página do cliente sem login (1,5) + página de pedidos do convidado (1,5) + fila do DJ com recarga (1) + QR e veto (0,5) + e-mail (0,5) + PDF (1,5) + calendário do mês (1) = 9 dias, nota 4 ([`core-stack.md`](../../.claude/core-stack.md)). Idiomas pt e es estão no core. | Cortar PDF e calendário levaria a 6,5 dias; a nota 5 pede até 5 |
| Encaixe no portfólio | 4 | Stack, idioma (pt) e cobrança avulsa pela Stripe no core; Pix e Boleto no Brasil conforme o `PAYMENTS.md`. Nenhum app do portfólio no ar: 4 é o teto. | Não sobe |
| Potencial de receita | 4 | US$ 4 por evento × 24 eventos por ano = US$ 96 (R$ 480) no primeiro ano, no Brasil; sem expansão com evidência. | Evidência de que o DJ paga mais de US$ 8 por evento, ou pacote por equipe |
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

Não rodou de novo: é o conselho da triagem anterior, sobre a ideia original. A versão lapidada só muda mercado (Brasil), cobrança (por evento) e a peça central (histórico), e o conselho já tinha pedido "um país só" e "preço que não dependa de ser barato". Registro dessa lacuna: o voto da versão lapidada não foi medido.

Três investiriam, com condições; nenhum disse que não investiria. O risco que os três levantaram é o mesmo: o NoSongRequests Pro e o BeatTribe já fazem quase tudo a US$ 7 a US$ 10, e o produto não tem fosso contra cópia. Dois apontaram a aquisição sem vantagem pessoal. As condições (um país só, DJs reais usando o plano grátis, uma frase que diga o que o produto faz e eles não, preço que não dependa de ser barato) estão em `founder/board.md`.

## Concorrentes

Acrescentados na lapidação: Check Cherry e Planpage (momentos e lista de obrigatórias e proibidas, em inglês) e o DJ Planning Center com link do cliente em modo leitura. Vibo (US$ 179/mês, app 2.0 em espanhol na App Store), EMP DJ (US$ 79 a 219), SongBoard (grátis ilimitado, Plus a US$ 49,99, inglês), NoSongRequests (US$ 10 Pro, US$ 100/ano; Elite para empresas de DJ), BeatTribe (a partir de US$ 7), DJ Planning Center (US$ 19,99 a 60), Gigbuilder e DJ Intelligence (US$ 25, CRM). Não achei avaliação pública com texto reclamando de nenhum deles. Detalhe em `founder/competitors.md`.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Nenhum app em português achado para repertório com o cliente; DJ Manager é CRM de gestão; EMP DJ e NoSongRequests atendem em inglês | R$ 59 = US$ 11,80 (câmbio R$ 5,008, [Suno](https://www.suno.com.br/analitica/moedas), 2026-10-07) | cerca de 8.600 fornecedores de música no Casamentos.com.br; evento de R$ 950 a R$ 20 mil | [B2B Stack](https://www.b2bstack.com.br/product/dj-manager), [Casamentos.com.br](https://www.casamentos.com.br/fornecedores), 2026-12-20 |
| México | es | Nenhuma plataforma local achada; Vibo 2.0 e BeatTribe listam espanhol | US$ 12 ≈ MXN 220 (câmbio não conferido); DJ cobra de MXN 5 mil a 25 mil por evento | guias de preço do [Cronoshare](https://www.cronoshare.com.mx/cuanto-cuesta/musica-boda); números repetidos em dezenas de cidades, pouco confiáveis | 2026-12-20 |
| Colômbia, Argentina, Espanha, Chile, Portugal | es, pt | não pesquisados um a um; os mesmos concorrentes de língua inglesa | não conferido | não conferido | |

O Vibo 2.0 e o BeatTribe listarem espanhol tira o espanhol da lista de mercados "vazios". O português (Brasil) é o único mercado sem concorrente achado, e é onde a ideia tem chance, mas o NoSongRequests funciona em qualquer país.

## Compradores simulados

O painel de 20 não rodou de novo; vale o da triagem anterior, que já trazia cobrança por evento como condição de 6 compradores. Teto, não previsão, e sobre a ideia original.

0 de 20 comprariam (é teto, não previsão). As objeções mais repetidas: já resolvo com WhatsApp e formulário (16); o plano grátis de um evento já basta (8 citam); não quero a marca de outro app na frente do meu cliente (6); mensalidade não se paga com poucos eventos, prefiro pagar por evento (6); o sinal ruim da festa pode derrubar o QR (1). O que viraria um "não" em "sim": link com a marca do DJ, cobrança por evento, plano grátis com mais de um evento.

## Riscos para as próximas etapas

Se a ideia seguir (lapidada ou mesmo assim), o `/market` e o `/monetize` precisam confirmar primeiro: (1) a interface do NoSongRequests e do BeatTribe em português e espanhol; (2) se DJs reais pagam US$ 12 por mês ou só aceitam cobrança por evento; (3) a taxa de resposta nos diretórios de um país só.
