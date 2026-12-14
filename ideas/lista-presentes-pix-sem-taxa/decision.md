---
etapa: decide
veredito: kill
nota: 21
data: 2026-12-14
motivo: 21/35, abaixo do corte de 25; Potencial de receita 2 (US$ 17,37 uma vez) e Operação enxuta 2 (o casal confere cada Pix no extrato) não mudaram desde a triagem, e o MVP caiu de 4 para 3. As regras novas do motor não mudam a régua, e a lapidação sem pesquisa nova chega a 23.
resumo: Reprovada: nota 21 de 35 (mínimo 25). As regras novas do motor não mudam a nota, e a lapidação com o que o dossiê já tem chega a 23; os 2 pontos que faltam dependem de provar um ticket acima de US$ 30, o que pede pesquisa na Triagem.
---

# Decisão: Cotamor (lista de presentes de casamento com Pix direto)

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada: nota 21 de 35 (mínimo 25) · 2026-12-14
>
> Reprovada: nota 21 de 35 (mínimo 25). As regras novas do motor não mudam a nota, e a lapidação com o que o dossiê
> já tem chega a 23; os 2 pontos que faltam dependem de provar um ticket acima de US$ 30, o que pede pesquisa na
> Triagem.
>
> **Próximo passo:** pergunta no board: descartar, seguir mesmo assim ou seguir com a versão "plano completo". Para
> lapidar com pesquisa, arraste o card para a Triagem.

## Resultado

**Reprovada: nota 21 de 35 (mínimo 25).** A ideia não vira repositório: fecha quatro pontos abaixo do corte, pelos
mesmos dois critérios que a reprovaram na triagem (receita de R$ 99 uma vez e a conferência de cada Pix pelo casal), e
nenhuma etapa trouxe evidência que os movesse.

## O que mudou nesta rodada (2026-12-14)

A primeira Decisão (2026-12-10) deu o mesmo 21. Na pergunta de decisão, a resposta escrita no board pediu duas coisas:
lapidar a ideia e verificar se as mudanças no motor subiriam a nota.

### As mudanças no motor

O PR do motor (refine-and-sourcing, mergeado na `main` em 2026-12-10, depois da primeira Decisão) mexeu em:

- lapidação de ideias reprovadas com nota de 21 a 24 (política, seção 13);
- versão combinada de dois eixos na Triagem (seção 7);
- de onde vêm as ideias (seção 12) e as palavras do board (seção 14).

A régua do scorecard (seção 1), os cortes de cada nota e a conta do Tamanho do MVP ficaram iguais. Reavaliado com as
regras atuais, o produto como está continua com **21**: nenhum critério muda de nota só pela régua nova. O que o motor
novo traz é um caminho, a lapidação, para procurar outra versão da ideia.

### A lapidação feita aqui

A lapidação é trabalho da Triagem (seção 13): ela reescreve o `idea.md` com a melhor versão, roda a triagem inteira de
novo e apaga os arquivos das etapas seguintes, que analisaram a versão antiga. A Decisão não faz isso, porque deixaria o
card na coluna errada com um dossiê pela metade. O que esta rodada fez foi o primeiro passo da lapidação: ver quanto
cada critério baixo pode subir com a evidência que o dossiê já tem. A pesquisa na web estava bloqueada nesta sessão, e
pela política um critério só sobe com fonte nova, então nenhum número abaixo é nota que vale. Não gravei `refine.md`
para não fechar a porta da lapidação completa na Triagem.

| Critério | Hoje | Versão lapidada | O que muda e de onde vem |
| --- | --- | --- | --- |
| Operação enxuta | 2 | 3 (estimada) | O presente passa a contar como dado quando o convidado declara o Pix, sem fila de conferência. O casal só consulta a lista de quem disse ter dado, se quiser. Sai o passo manual que a política conta contra e que foi a objeção mais repetida do painel de 20 (9 de 20, `triage.md`). Baixa automática de verdade pediria Open Finance, que está em "Fora do core" (`.claude/core-stack.md`). |
| Tamanho do MVP | 3 | 4 (estimada) | Contribuição sem situação (1 dia em vez de 2) e o RSVP fora do MVP (menos 1,5): 12 − 2,5 = 9,5 dias, nota 4 pela conta da `core-stack.md` (até 10 dias). |
| Potencial de receita | 2 | 2 | Não sobe com o que existe. A nota 3 pede US$ 30 (cerca de R$ 171) no primeiro ano, e os 19 compradores do painel de 100 acham caro a partir de R$ 129–150 (`pricing.md`). Os caminhos que poderiam subir — pacote da assessora (cerca de US$ 104), plano completo a R$ 169, assinatura — não têm fonte de que alguém pague. |
| Aquisição barata | 3 | 3 | Sem canal novo. |
| **Total** | **21** | **23 (estimada)** | Abaixo do corte. |

Faltam dois pontos, e eles só podem vir de Potencial de receita, a partir de 3, com fonte. O que procurar na
Triagem, com a pesquisa liberada:

1. **Assessoras e cerimonialistas pagando mensalidade por software.** Se existir no Brasil um sistema para
   cerimonialista com preço publicado, o eixo "quem paga" ganha a fonte que faltou na triagem (variante `assessor`,
   Disposição a pagar 2 por falta de evidência), e um pacote recorrente leva a receita a 3 ou 4.
2. **Preço oficial do plano de cima do iCasei.** Hoje o "cerca de R$ 150" vem de um site de cupom. Um preço oficial
   acima de R$ 171 sustentaria um plano único mais caro.
3. **Exportação do extrato em OFX ou CSV nos bancos mais usados.** Com a página de ajuda oficial, a conciliação por
   arquivo (o casal sobe o extrato e o app marca os presentes sozinho) vira a evidência de Operação 3 sem depender da
   palavra do convidado.

Com 23 de partida, a versão lapidada precisa das duas primeiras: uma delas leva a receita a 3 (24), e a outra ou uma
nota 4 em receita fecha o corte.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | Nada. Cerca de 949 mil casamentos civis em 2024 (IBGE) e centenas de queixas no Reclame Aqui contra iCasei e Casar.com (`triage.md`). O `/seo` não achou volume de busca público, então não sobe para 5. |
| Disposição a pagar | 3 | 3 | Mantida. Cinco concorrentes cobram 3% a 3,89% por presente e os clientes reclamam (`founder/competitors.md`). O painel de 100 comprou 19% (contra 25% no de 20), e confiança virou o primeiro motivo de recusa: 35 de 81 (`market.md`). Os 19 compradores aceitam até R$ 129–150, o que sustenta o 3 e não dá base para o 4. |
| Aquisição barata | 3 | 3 | Mantida. O `/seo` confirmou que a cauda longa ("lista de presentes sem taxa", "Pix de casamento") não tem site brasileiro de Pix direto na primeira página, mas os termos centrais estão com Nubank, Casamentos.com.br e Serasa (`seo.md`). O rodapé "feito com Cotamor" é um loop que só converte quando o convidado casa, e não foi provado. |
| Tamanho do MVP | 4 | 3 | Caiu. Com o domínio fechado, a recontagem das Telas deu 12 dias contra 9,5 da triagem: o Casamento virou recurso próprio e a publicação liberada pela compra entrou na conta (`screens-review.md`). Continua dentro das 3 semanas e sem item fora do core. |
| Encaixe no portfólio | 4 | 4 | Nada. Stack do core, pt-br, cobrança pela Stripe com Pix e cartão no Brasil (`pricing.md`); sem app do portfólio no ar, 4 é o teto. |
| Potencial de receita | 2 | 2 | Mantida. Pagamento único de R$ 99 (US$ 17,37), escolhido no board, abaixo dos US$ 30 da nota 3. A Expansão traz um upgrade a R$ 149 (cerca de US$ 26), que somado ao plano daria US$ 43 só para quem compra os dois; sem taxa de conversão com fonte, não entra na nota (`pricing.md`). |
| Operação enxuta | 2 | 2 | Mantida. O fluxo do `kickoff.json` deixa a conferência com o casal: ele abre Recebidos ao lado do app do banco, compara valor, nome e identificador e marca cada Pix. As Telas reduziram o trabalho (fila de pendentes, resposta em um toque), mas o passo manual do cliente continua, e a política conta contra. |
| **Total** | **22** | **21** | |

## Checagem da Decisão

- [x] founder-plan: Not yet (margem e ano 1 passam; a taxa de compra do painel, 19%, fica abaixo da barra de 25%)
- [x] Margem por venda: US$ 15,84 (R$ 90,25) por casal, com a Vercel Pro no custo fixo
- [ ] Nota: 21/35, abaixo do corte de 25
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

A checagem falha na nota.

## Números

Do [`founder/cfo.md`](founder/cfo.md) e do [`founder/business-plan.md`](founder/business-plan.md), a R$ 5,70 por
dólar:

| Número | Valor |
| --- | --- |
| Margem por venda | US$ 15,84 (R$ 90,25), 91% do preço |
| Custo fixo | US$ 21,46 (R$ 122) por mês, quase todo a Vercel Pro |
| Ponto de equilíbrio | 1,4 casal por mês |
| Ano 1 | US$ 5.576 (R$ 31,8 mil) de receita e US$ 4.827 (R$ 27,5 mil) de lucro operacional; metade do volume dá US$ 2.285 (R$ 13 mil) |
| CAC máximo | US$ 15,84 (R$ 90) por casal, igual à margem, porque não há recompra (`seo.md`) |

O dinheiro por venda não é o problema. O lucro do ano 1 depende de uma rampa de 3 a 60 casais por mês que nenhum
teste confirmou.

## Mercados

| Mercado | Papel | Receita por cliente |
| --- | --- | --- |
| Brasil | lançamento | US$ 17,37 (R$ 99), uma vez |
| Portugal | fora | WithJoy já tem lista em dinheiro sem taxa; o core não tem pt-PT nem MB Way |
| Espanha | fora | Bizum exige IBAN espanhol e não há QR com valor verificado |
| Estados Unidos | fora | Zola, Honeyfund e Joy cobram pouco ou nada, então "sem taxa" não diferencia |

Sem ordem de expansão: o diferencial depende do BR Code estático do Pix (`market.md`, `research/paises.md`).

## Riscos

1. **Volume.** SEO de cauda longa e uma marca nova sem prova social. O que fazer: pré-venda a R$ 99 contra R$ 129 com
   cinco a dez casais do nicho de planilha, antes de escrever código.
2. **Conferência manual do Pix.** É o motivo de Operação 2 e uma das objeções que mais aparecem. O que fazer: na
   lapidação, trocar a conferência pela palavra do convidado ou pela conciliação por arquivo de extrato, as duas
   dentro do core.
3. **Premissa regulatória.** Que gerar BR Code estático dispense autorização do BCB vem do Asaas e do rascunho, não da
   leitura completa do manual. O que fazer: confirmar antes de construir, se a ideia voltar.

## Se graduar

Só vale se alguém decidir seguir mesmo assim. Repositório sugerido: `cotamor`. O `/kickoff --specs` do fork receberia
o `kickoff.json` (quatro entidades: Casamento, Presente, Contribuição e Presença; quatro fluxos, começando pela
publicação paga), o `DOMAIN.md`, o `SCREENS.md` com as oito telas, o `brand.md` (tema Solstice) e o `pricing.md` com
o plano único de R$ 99.

## Expansão

Em ordem de prioridade, do `pricing.md`:

1. Upgrade para R$ 149 (cerca de US$ 26): convite digital, lista de agradecimento exportável, site por 12 meses, sem a
   marca no rodapé.
2. Pacote de sites para a assessora: sem evidência de que pague, mas é o eixo com maior receita por cliente.
3. Cartão impresso com o QR Code da lista: exige fornecedor de impressão, fora do core.
4. Chá de casa nova e chá de bebê: evidência fraca (variante `eventos`, 19 de 35).

## Regra dos 90 dias

Se graduar e lançar, o app congela ou sai do ar 90 dias depois do lançamento sem nenhuma venda.

## O que poderia salvar a ideia numa rodada nova

O eixo **quem paga** (a assessora comprando um pacote de sites ou uma mensalidade) é o único que leva Potencial de
receita a 3 ou mais, se a pesquisa achar preço publicado de software para cerimonialista ou uma pré-venda mostrar que
elas pagam. Somado ao eixo **o que soma** (presente que conta como dado sem conferência, e um MVP sem RSVP), a versão
combinada parte de 23. Sem fonte nova em receita, a ideia volta com a mesma nota.
