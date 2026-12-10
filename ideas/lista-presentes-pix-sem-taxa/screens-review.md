---
etapa: screens
veredito: continue
data: 2026-12-10
resumo: 8 telas desenhadas no tema Solstice da marca, com print de cada uma e todas aprovadas no gate B; sloplint sem FAIL. A recontagem do MVP com o domínio fechado dá 12 dias (nota 3, antes 4), dentro das 3 semanas.
---

# Gate B: Cotamor

> **Etapa:** Telas (`/screens`) · **Veredito:** continue · 2026-12-10
>
> 8 telas desenhadas no tema Solstice da marca, com print de cada uma e todas aprovadas no gate B; sloplint sem FAIL.
> A recontagem do MVP com o domínio fechado dá 12 dias (nota 3, antes 4), dentro das 3 semanas.
>
> **Próximo passo:** a Simulação decide se roda; o `/decide` revisa a nota com o Tamanho do MVP em 3 (soma 21/35,
> contra 22 na triagem) e com a escolha de seguir que já foi feita no board depois do `kill` da triagem.

## Domínio

Quatro entidades no `kickoff.json`: Casamento (o site e a chave Pix), Presente (item com cotas), Contribuição (o Pix
que o convidado diz ter feito, esperando conferência) e Presença (RSVP). Quatro fluxos, começando pela primeira venda:
o casal monta tudo e vê a prévia de graça e só paga os R$ 99 para publicar.

Recursos do core ligados: onboarding, cobrança (compra avulsa no Stripe Checkout, com Pix ou cartão), notificações,
e-mails e upload. O upload entrou porque a lista tem foto em cada presente e o site tem foto de capa; ele exige o plano
Blaze do Firebase, com gasto perto de zero num MVP (`core-stack.md`). Organizações ficam desligadas: o casal usa uma
conta só.

O site encerra 90 dias depois do casamento por uma regra calculada na leitura, sem tarefa agendada, então nada fora do
core entra no fluxo principal.

### Tamanho do MVP, refeito

Casamento (1,5) + Presente (1,5) + Contribuição com situação (2) + Presença (1,5) + páginas públicas por link (1,5) +
BR Code estático (0,5) + e-mail ao casal a cada aviso (0,5) + publicação liberada pela compra (1) + tema (2) = **12
dias, nota 3** pela [`core-stack.md`](../../.claude/core-stack.md).

A triagem tinha contado 9,5 dias (nota 4). A diferença vem do Casamento como recurso próprio e da regra que libera a
publicação depois do pagamento, que a conta da triagem não separava. Fica abaixo de 3 semanas e sem item "fora do core",
então não abre variante nesta etapa; a nota do scorecard cai de 22 para 21/35 e o `/decide` a revisa.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Início | [screens/inicio.html](screens/inicio.html) | [screens/inicio.png](screens/inicio.png) | Sim: abre com R$ 99 contra a taxa de cada concorrente em R$ 10 mil de presentes | Taxas do `idea.md` e do `founder/competitors.md`; Uizze pulado (sem chave) | Página de marketing, sem dado carregado; FAQ com aberto e fechado | Taxas com fonte e data; nenhum depoimento ou número inventado | Vence o título "R$ 99 uma vez. O resto é presente.", depois a tabela da conta | Sem versão de 390 px desenhada | aprovada |
| Site do casal | [screens/site-do-casal.html](screens/site-do-casal.html) | [screens/site-do-casal.png](screens/site-do-casal.png) | Sim: cada presente com as cotas contadas num filete e "Dar presente" | Convite impresso em creme e serifa (`brand.md`); Uizze pulado | Carregando, lista vazia, site encerrado e erro | Casal, local e presentes de exemplo com valores que fecham com o painel | Vencem os nomes do casal; depois a lista | Nome de presente muito longo não foi testado | aprovada |
| Presente e Pix | [screens/presente-pix.html](screens/presente-pix.html) | [screens/presente-pix.png](screens/presente-pix.png) | Sim: QR Code e copia e cola reais, gerados no padrão BR Code com valor e identificador | Manual do BR Code do BCB citado na triagem; Uizze pulado | Escolher cotas, carregando, presente completo, erro e avisado | Chave aleatória fictícia; o QR lê de verdade um Pix de R$ 160,00 para "LIVIA MENDES" | Vence o valor em Yeseva, depois o QR | O QR não foi lido por um app de banco; o CRC foi calculado pelo script que gerou o código | aprovada |
| Confirmar presença | [screens/presenca.html](screens/presenca.html) | [screens/presenca.png](screens/presenca.png) | Sim: "Vou, claro" e "Não vou" como o cartão de resposta de um convite | `brand.md`, seção Aparência; Uizze pulado | Enviando, erro de campo, enviado e prazo encerrado | Datas e nomes de exemplo coerentes com o site | Vence a pergunta "Você vem ao casamento?" | Sem estado de excesso | aprovada |
| Meu site | [screens/app-site.html](screens/app-site.html) | [screens/app-site.png](screens/app-site.png) | Sim: a chave Pix tem seção própria, com a aleatória recomendada e o teste de R$ 1,00 | Pedido da triagem: aviso de CPF e telefone (LGPD) e texto sem promessa de confirmação automática; Uizze pulado | Carregando, chave CPF, chave inválida, erro ao salvar, pagamento em processamento e no ar | Nenhum número redondo inventado; R$ 99 e 90 dias vêm do `pricing.md` | Vence o cartão "Publicar o site" com o único botão vermelhão | Upload da foto só desenhado como vazio | aprovada |
| Presentes | [screens/app-presentes.html](screens/app-presentes.html) | [screens/app-presentes.png](screens/app-presentes.png) | Sim: cotas recebidas, esperando conferência e livres no mesmo filete | Recebidos e site do casal (os números batem entre as três telas); Uizze pulado | Novo presente, lista vazia, carregando, excluir com cotas dadas e erro | Totais somam: R$ 1.270 recebidos, R$ 400 esperando, 16 de 36 cotas livres | Vencem os totais, depois a tabela | Tabela com 60 linhas não foi testada | aprovada |
| Recebidos | [screens/app-recebidos.html](screens/app-recebidos.html) | [screens/app-recebidos.png](screens/app-recebidos.png) | Sim: cada aviso traz o que o extrato mostra (valor, nome e identificador) e duas respostas grandes | Risco de baixa manual da triagem e do `variants.md`; Uizze pulado | Não chegou com desfazer, nada para conferir, carregando e erro | Recados e nomes de exemplo, valores coerentes com a lista | Vence o total "3 Pix para conferir, R$ 400,00" | Desenhada só no celular, onde o casal confere ao lado do app do banco | aprovada |
| Presenças | [screens/app-presencas.html](screens/app-presencas.html) | [screens/app-presencas.png](screens/app-presencas.png) | Sim: abre com as pessoas para o buffet, o número que o casal leva ao bufê | Pergunta do RSVP no `idea.md`; Uizze pulado | Nenhuma resposta, carregando e erro | 26 respostas sim mais 15 acompanhantes dão os 41 do topo | Vence o 41 | Paginação desenhada só como botão | aprovada |

As telas do convidado (site, presente e presença) e Recebidos têm 390 px de largura, porque são usadas no celular. O
Início e as outras telas do painel têm 1440 px. Cada tela traz o estado principal em cima e os outros estados embaixo,
cada um com o nome.

## Design

- **hallmark:** tema Solstice, luz `long-light`, escolhido pela Marca e não trocado: creme, marrom tinta, um vermelhão
  por tela, filetes dourados, Yeseva One nos títulos e valores, Archivo no texto, Archivo Narrow nas legendas. O painel
  seguiu o escopo App screens (barra no topo com quatro destinos, sem barra lateral); a landing seguiu o fluxo de página,
  com a tela real do convidado no hero. Os `tokens.css` e `base.css` vieram do `scaffold --brand --scope app`.
- **anti-ui-slop:** contrato por tela antes do HTML, com o objeto principal e os estados obrigatórios: lista com cotas
  (site), valor e QR (Pix), resposta sim ou não (presença), cartão de publicar (Meu site), filete de cotas (Presentes),
  fila de conferência (Recebidos) e contagem do buffet (Presenças). Carregando, vazio e erro em toda tela que carrega
  dado. O Uizze MCP não estava disponível nesta sessão, então a evidência veio do dossiê.
- **design-taste-frontend:** a copy da landing tem a voz da marca, que mostra a conta: "R$ 99 uma vez. O resto é
  presente." e a seção "Sem letras miúdas", que diz que a conferência é do casal antes de alguém perguntar.
- **frontend-design e ui-ux-pro-max:** hierarquia por tamanho de Yeseva nos valores, tabela antes de cartões no painel,
  controles de 40 a 48 px e alvo de 44 px no celular.
- **sloplint:** 0 FAIL nas 8 telas. Corrigido no caminho: crédito das fotos em Presentes, espaçamento fora da escala,
  segunda receita de botão cheio, faixa lateral no aviso de CPF, `:active` e `:disabled`, aspas retas e largura de
  container. Um `REFLEX 65` fica justificado: o linter aponta "creme, Yeseva e acento quente" como um visual conhecido,
  mas é o tema que a Marca escolheu de propósito, e o carimbo de cada tela diz `solstice (by request)`.
- **QR Code:** preto e branco levemente tingidos (`oklch(16% 0.01 50)` sobre `oklch(99.5% 0.005 85)`), em vez de preto e
  branco puros, para passar no lint sem perder o contraste que o leitor do banco precisa.
- **web-design-guidelines (checagem final):** todo campo tem rótulo, todo controle tem foco visível, os estados de erro
  usam `role="alert"` e os de sucesso `role="status"`, as fotos têm `alt` (vazio nas miniaturas ao lado do nome), o
  vermelhão com texto creme fica em 5,2:1 e o texto discreto em 5,6:1. A checagem mudou o link de "Ver a lista de
  presentes", que herdava sublinhado dentro do botão.
- **Fotos:** biblioteca da hallmark (Wikimedia Commons), com crédito no rodapé de cada tela. O casal troca pelas dele.

## Fora do MVP

- Lista vinculada a lojas e pagamento do convidado por cartão.
- Conciliação automática do Pix: exige um PSP e intermediar o dinheiro, o que tira a promessa de "sem taxa".
- Convite digital e impresso, lembrete agendado por e-mail e domínio próprio do casal.
- Exportar a lista de agradecimentos ou as presenças em planilha.
