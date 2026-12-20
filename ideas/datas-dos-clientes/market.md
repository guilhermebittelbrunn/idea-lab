---
etapa: market
veredito: continue
data: 2026-12-20
resumo: "Aprovada com ressalva: lançamento só no Brasil, para o corretor de seguros autônomo. O painel de 100 compradores simulados deu 2 compras no Brasil (de 50) e nenhuma na Espanha (de 50); o preço de R$ 49 cabe na faixa aceita (R$ 15 a R$ 59), mas ninguém paga por aviso por e-mail sem teste."
---

# Mercado: Datas dos Clientes

> **Etapa:** Mercado (`/market`) · **Resultado:** Aprovada com ajuste · 2026-12-20
>
> Aprovada com ressalva: lançamento só no Brasil, para o corretor de seguros autônomo. O painel de 100 compradores simulados deu 2 compras no Brasil (de 50) e nenhuma na Espanha (de 50); o preço de R$ 49 cabe na faixa aceita (R$ 15 a R$ 59), mas ninguém paga por aviso por e-mail sem teste.
>
> **Próximo passo:** o `/monetize` testa R$ 29 a R$ 49, um teste grátis e o plano anual. O que mais derruba a venda (o aviso sai por e-mail e o segurado responde no WhatsApp) não muda com preço; o `/decide` precisa pesá-lo.

## Nicho

O menor grupo com o problema forte e alcançável sem anúncio: corretor de seguros pessoa física, autônomo, com 100 a 500 apólices e sem sistema de gestão (ou com um que só lista vencimentos). O Brasil tem 85.209 corretores pessoa física ativos ([CQCS](https://cqcs.com.br/noticia/mercado-alcanca-marca-inedita-de-85-mil-corretores-pessoas-fisicas/), 2026-07-22). Dentro dele, o recorte que o painel valorizou é o corretor **preocupado com responsabilidade** (2 de 5 compraram). Ele é pequeno: 10% do público no `customer.json`, ou uns 8.500 corretores se a proporção valesse na vida real, o que o painel não prova.

O canal nomeado continua sendo o grupo de WhatsApp Bom Dia Seguro, do CQCS, os sindicatos (Sincor) e a busca de cauda longa ("planilha de vencimento de apólice", "aviso de renovação de seguro para cliente"). Nenhum contato foi feito.

## Persona

**Marta, 52 anos, corretora autônoma em Campinas.** Tem cerca de 300 apólices de auto, residencial e vida numa planilha. Responde segurados pelo WhatsApp o dia todo e olha a planilha uma vez por semana. Fica em grupos de WhatsApp de corretores.

- **Gatilho de compra:** uma renovação esquecida que virou reclamação, ou a leitura de que a Lei 14.430/22 trata a assistência na renovação como dever do corretor ([CQCS](https://cqcs.com.br/noticia/falta-de-assistencia-na-renovacao-pode-responsabilizar-corretores/), 2026-06-22).
- **Quem aprova:** ela mesma. Não há comprador separado.
- **O que ela precisa ver antes de pagar:** o aviso saindo pelo WhatsApp ou um teste grátis com a carteira dela (26 dos 50 do painel do Brasil pedem teste ou mês grátis).

## Objeções

Contagem sobre as respostas do painel do Brasil (50 compradores); uma resposta pode cair em mais de uma linha. A classificação foi feita por palavras-chave sobre o texto das respostas, então os números valem como ordem de grandeza.

| Objeção | Quantos no painel | Resposta do produto |
| --- | --- | --- |
| O segurado responde no WhatsApp e não abre e-mail | cerca de 27 de 50 | Dá só em parte: a lista do dia abre o WhatsApp do corretor com a mensagem pronta, mas ele ainda aperta o botão. Mandar sozinho pelo WhatsApp do segurado pede a API paga (US$ 0,0625 por mensagem, [Wati](https://www.wati.io/pt-br/blog/precos-da-plataforma-do-whatsapp-business/), 2026-12-20) e o core não cobre. Não dá. |
| Ter de subir a planilha a cada apólice nova | cerca de 25 de 50 | Dá em parte: importar planilha de novo e cadastrar apólice avulsa no painel. Importar direto do sistema de gestão fica fora do MVP. |
| Já resolve de graça com Brevo, Agendor, planilha ou Agenda | cerca de 21 de 50 | Só o registro do aviso (data, hora, abertura do link) é diferente; nenhum dos grátis guarda isso. O painel não valorizou o registro sem parecer que diga que ele vale como prova (7 citam a dúvida). |
| Preço de R$ 49 por mês é alto para uma tarefa de minutos por semana | cerca de 17 de 50 | O preço está na faixa aceita, mas 8 passam por preço. Teste de R$ 29 a R$ 39 e plano anual no `/monetize`. |
| Já tem sistema de gestão que lista os vencimentos | cerca de 15 de 50 | Não dá. É o segmento que não compra (0 de 12); o produto não substitui o sistema nem importa dele. |

A objeção de LGPD (8 de 50 no Brasil, 13 de 50 na Espanha, com RGPD) pede contrato de tratamento, aviso ao segurado, descadastro e exclusão a pedido. Está no `triage.md` e entra no MVP.

## Mercados

Painel completo, dividido entre os dois mercados mais promissores da triagem: **50 compradores no Brasil** (`founder/panel/`) e **50 na Espanha** (`founder/panel-es/`), cada um com o preço na moeda local. Com os 20 do painel rápido da triagem (todos no Brasil), são 120 compradores simulados. Taxa de compra é teto, não previsão.

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt-br | Segfy, Agger ONE, SeguroLink (gestão); Agendor e Brevo (grátis) | Proposto R$ 49 (US$ 8,49); sistemas de R$ 105,76 a R$ 198 (US$ 18 a US$ 34); painel: aceita de R$ 15 a R$ 59, "caro" na mediana R$ 44 | Cartão pela Stripe; Pix aparece como "invite only" para empresa no Brasil ([`PAYMENTS.md`](../../core/docs/PAYMENTS.md)); câmbio R$ 5,77 em 2026-12-14 ([Brasil 61](https://brasil61.com/n/dolar-fecha-a-r-5-77-e-euro-encerra-cotado-a-r-6-20-bras2617620)) | **Lançamento** | Única praça com lei que força o problema (Lei 14.430/22), 85.209 corretores pessoa física e concorrentes pagos de R$ 105 a R$ 198 que mostram que o corretor paga por software de renovação. 2 de 50 compraram; 1 dos 20 da triagem. | [CQCS](https://cqcs.com.br/noticia/mercado-alcanca-marca-inedita-de-85-mil-corretores-pessoas-fisicas/); `founder/panel/results.md` |
| Espanha | es | Programas de cartera sem preço público (negociado por correduría e nº de pólizas); CRMs genéricos: Zoho Bigin € 35, HubSpot € 35, Freshsales € 45, Clientify € 99 para 5 pessoas | Proposto € 9 (US$ 9,80 a 1,09); painel: aceita de € 3 a € 15, "caro" na mediana € 12 | Cartão e SEPA Debit pela Stripe ([`PAYMENTS.md`](../../core/docs/PAYMENTS.md)); câmbio EUR/USD de cerca de 1,07 a 1,09 em dezembro de 2026 ([Brasil 61](https://brasil61.com/n/dolar-fecha-a-r-5-77-e-euro-encerra-cotado-a-r-6-20-bras2617620)) | **Expansão, 1ª** (condicionada) | 0 de 50 compraram. O mercado é pequeno: 884 corredores pessoa física inscritos na DGSFP em 21/11/2025 (citação indireta do informe anual; não vi a fonte original) contra 3.445 no total. As razões do "não" mudam: 39 de 50 citam subir a hoja de novo, 29 pedem prova de valor do registro, 13 citam RGPD, 8 dizem que a seguradora já avisa. A lei brasileira não vale lá; o equivalente local (dever de assessoria da Ley 26/2006) não foi lido. Não há acesso a corredores. Só entra se o Brasil provar pagamento. | [Pérez-Llorca / DGSFP](https://www.perezllorca.com/wp-content/uploads/2026/01/Nota-Juridica-Fusiones-y-adquisiciones-MA-de-corredurias-de-seguros-en-Espana.pdf); [Clientify](https://clientify.com/blog/crm/mejores-crm-corredurias-seguros); [Hackceleration](https://hackceleration.com/es/labs/mejor/crm-corredurias-seguros); `founder/panel-es/results.md` |
| Portugal | pt-pt | Não pesquisados nesta rodada | n/d | Cartão; Multibanco e MB Way não confirmados na Stripe | **Expansão, 2ª** | O core serve em português, então o custo de idioma é pequeno. Há mais de 10 mil mediadores de seguros, mas o dado não tem data e inclui empresas ([Jornal de Negócios](https://www.jornaldenegocios.pt/empresas/banca---financas/detalhe/ha-mais-de-10-mil-mediadores-de-seguros-mas-estao-a-ficar-velhos)). Sem concorrente, preço nem lei levantados. Entra depois da Espanha só com pesquisa nova. | idem |
| México e resto da América Latina | es | Não pesquisados | n/d | n/d | **Fora** (por enquanto) | A busca não achou número de corretores registrados na CNSF nem regra de aviso de renovação, e o corretor mexicano é figura diferente do agente de seguros. Sem demanda com fonte, não entra. Reabre se a Espanha passar. | [Ahorra Seguros](https://ahorraseguros.mx/seguros-de-autos/guias/agente-de-seguros/) |
| EUA e países de língua inglesa | en | AgencyZoom (plano Essential US$ 149 por mês, até 7 usuários), Better Agency (US$ 179 por 2 pessoas; US$ 299 em outras listas) | US$ 149 a US$ 299 por agência | Cartão, ACH Direct Debit | **Fora** | Concorrentes são CRMs completos de US$ 149 a US$ 299, 15 a 30 vezes o preço proposto, e não achei lei equivalente à 14.430/22 nem canal. Não confirmei se esses CRMs incluem aviso de renovação. O produto de US$ 10 não tem o diferencial que motiva a compra no Brasil. | [AgencyZoom](https://support.agencyzoom.com/en/articles/16131002-overview-of-plan-types-in-agencyzoom); [Better Agency](https://betteragency.io/pricing) |

Consultas em 2026-12-20. O preço em dólar do plano da Espanha sai de € 9 a 1,09.

### Escolha do lançamento

Um país só: **Brasil**. Não houve empate: a Espanha tem 0 de 50, mercado menor, nenhum canal e a lei é outra. Não é pergunta. A segunda vaga de lançamento fica vazia por falta de evidência, e não por preferência.

### Idioma

O problema é buscado em português no Brasil ("aviso de renovação de seguro", "vencimento de apólice"). O `defaultLocale` é `pt-br`. O espanhol só entra se a Espanha passar; não foi pesquisada a busca por idioma nela.

### Onde o público se reúne

Grupos de WhatsApp de corretores (Bom Dia Seguro, CQCS, mais de 4 mil profissionais em 2019 ([CQCS](https://cqcs.com.br/noticia/corretores-podem-participar-de-grupo-exclusivo-sobre-seguros-no-whatsapp/))), sindicatos (Sincor), redes sociais (a Fenacor diz que cerca de 85% dos corretores as usam com clientes). Na Espanha, o colégio de mediadores de cada província e grupos de WhatsApp: 11 dos 50 do painel dizem que adotariam por indicação de colega.

## O que o painel completo mudou em relação à triagem

- **A taxa de compra caiu de 5% para 4% no Brasil** (1 de 20 na triagem, 2 de 50 agora) e foi a **0% na Espanha**. Quem compra é o corretor que se preocupa com a responsabilidade e não tem sistema que prove o aviso (P024 e P033), como na triagem. Os 12 corretores com sistema de gestão não compram.
- **O preço de R$ 49 não é o problema principal.** A faixa aceita pelo painel é de R$ 15,03 a R$ 59,10; o ponto "caro" e "barato" se cruzam em R$ 28,93, e a mediana de "começa a ficar caro" é R$ 44. Mas o que os compradores pedem para mudar de ideia não é preço: 20 de 50 pedem aviso direto pelo WhatsApp, 26 pedem teste grátis e 15 pedem prova de que o registro vale numa reclamação. A triagem já tinha apontado o WhatsApp; o painel maior confirma.
- **O registro como prova** foi pedido por 15 de 50 no Brasil e 29 de 50 na Espanha, quase sempre como "se valesse como prova", nunca como "já vale". Sem parecer, o texto de venda fica em "registro de cada aviso enviado".
- **Subir a planilha de novo** é a segunda objeção (25 de 50 no Brasil e 39 de 50 na Espanha). A triagem tinha 1 em 20. Quem tem sistema pede integração.
- **LGPD** subiu de 3 de 20 para 8 de 50 (Brasil) e 13 de 50 (Espanha, RGPD).
- **Nenhum critério do scorecard cai.** Disposição a pagar já estava em 2, e a nota da triagem (25 de 35) não depende da taxa do painel (política, seção 1). O risco que a triagem já havia descrito se confirmou: a taxa de compra continua baixa, e a ideia passa no limite.

## Perguntas em aberto

Nenhuma para quem acompanha o board.

Para as etapas seguintes:

- O `/monetize` testa R$ 29, R$ 39 e R$ 49, plano anual e teste grátis de 30 a 60 dias. A curva do painel está em `founder/pricing-curve-br.md` (Brasil) e `founder/pricing-curve-es.md` (Espanha).
- O `/decide` pesa o risco que o preço não resolve: o aviso por e-mail, quando o segurado responde no WhatsApp.
- Um parecer curto de advogado ou entidade (Fenacor, Sincor) sobre o valor do registro de aviso sairia mais barato do que desenvolver o produto e é o que mais move o painel.
- Ler a Ley 26/2006 e o equivalente português só se a expansão avançar.
