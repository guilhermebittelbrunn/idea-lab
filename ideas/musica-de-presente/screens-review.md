---
etapa: screens
veredito: continue
data: 2026-12-14
resumo: "Aprovada: 8 telas desenhadas no tema Spore, do site à página do presente, todas aprovadas no gate de design e sem FAIL no sloplint. O MVP fica em cerca de 9 dias de construção, dentro das 3 semanas."
---

# Gate B: Canticor

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-14
>
> Aprovada: 8 telas desenhadas no tema Spore, do site à página do presente, todas aprovadas no gate de design e sem
> FAIL no sloplint. O MVP fica em cerca de 9 dias de construção, dentro das 3 semanas.
>
> **Próximo passo:** a Simulação decide pela política se roda o MiroFish sobre a landing e a página do presente;
> depois, a Decisão compila o plano.

## Domínio e tamanho

O `kickoff.json` agora tem quatro entidades (Música, Versão, Foto e Compra), três fluxos (primeira venda, quem
recebe abre o presente, refazer ou devolver) e nove regras. Os documentos gerados estão em [`PRODUCT.md`](PRODUCT.md),
[`DOMAIN.md`](DOMAIN.md), [`SCREENS.md`](SCREENS.md) e [`DESIGN-PROMPT.md`](DESIGN-PROMPT.md).

Refiz a conta de tamanho da [`core-stack.md`](../../.claude/core-stack.md) com o que ficou no domínio: Música com a
entrevista como recurso de domínio (1,5) + letra por modelo de texto (1,5) + música por modelo, com fila e espera
(1,5) + página pública do presente (1,5) + regras de prévia, refação e devolução (1,5) + e-mails de confirmação e de
"o presente foi aberto" (1) + recusa de pedido "na voz de" antes da geração (0,5) = 9 dias, nota 4. Fotos (upload),
cobrança com Pix, login por link e admin vêm prontos do core. A Triagem deu nota 3 (11 dias) porque contava a entrega
agendada e a letra sincronizada; as duas ficaram fora deste corte, como a própria triagem sugeriu, e o
[`pricing.md`](pricing.md) já tinha tirado a entrega agendada. Nenhum item "fora do core" entrou no fluxo principal,
então não houve variante a testar.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Página inicial | [`screens/index.html`](screens/index.html) | [`screens/index.png`](screens/index.png) | sim: o hero é uma música de exemplo com a letra e o nome em destaque, e o preço vem com a garantia de 7 dias, que responde à trava de confiança do painel | anatomia de página de produto avulso da hallmark; referências da Uizze não consultadas (sem MCP) | padrão e exemplo tocando; a página não carrega dados | letra e respostas escritas para o nicho (Dona Dú, bolo de fubá); nenhum número, depoimento ou logo | vence o título e o cartão do exemplo; o preço em rosa vence na seção dele | só 1440 px; a versão de 390 px não foi desenhada | aprovada |
| Entrevista | [`screens/musicas-nova.html`](screens/musicas-nova.html) | [`screens/musicas-nova.png`](screens/musicas-nova.png) | sim: o campo "Como se fala" ao lado do nome é o diferencial da ideia | formulário em passos com progresso escrito (padrão de onboarding móvel) | preenchendo, erro de validação, salvando, rascunho salvo e o passo de estilo | nomes, apelidos e estilos reais do público | vence a pergunta do passo e o botão Continuar | os passos 1, 3 e 4 aparecem só nos estados; o passo 3 aparece no erro | aprovada |
| Revisar a letra | [`screens/musicas-id-letra.html`](screens/musicas-id-letra.html) | [`screens/musicas-id-letra.png`](screens/musicas-id-letra.png) | sim: a folha da letra com os nomes em destaque para conferir a grafia | revisão antes de gerar, como num editor de texto | gerando letra, letra pronta, editando, erro na geração, pedido recusado | letra completa em português, sem lorem ipsum | vence a folha da letra; o botão Gerar a prévia vem logo abaixo | a edição aparece como textarea simples; não testei letra muito longa | aprovada |
| Prévia e pagamento | [`screens/musicas-id-previa.html`](screens/musicas-id-previa.html) | [`screens/musicas-id-previa.png`](screens/musicas-id-previa.png) | sim: os 30 segundos tocam antes do preço, que é a promessa da oferta | checkout com extras marcáveis (order bump) | gerando prévia, prévia pronta, limite de prévias, Pix pendente, erro no pagamento | preços do `pricing.md` (R$ 39,90, R$ 6,90, R$ 9,90) | vence o player; depois o total em rosa e o botão Pagar | o checkout da Stripe em si é a página dela, fora do desenho | aprovada |
| Música pronta | [`screens/musicas-id.html`](screens/musicas-id.html) | [`screens/musicas-id.png`](screens/musicas-id.png) | sim: duas versões para escolher e o link do presente com QR | lista de faixas com ação por linha | gerando versões, versões prontas, aberta por quem recebeu, refação, falhou | recado, prazo de refação (21/12) e endereço curto coerentes com a compra de 14/12 | vence o título; a ação principal é Copiar link do presente | as fotos são espaços reservados para as do comprador | aprovada |
| Minhas músicas | [`screens/musicas.html`](screens/musicas.html) | [`screens/musicas.png`](screens/musicas.png) | sim: cada linha diz se quem recebeu já abriu o presente | lista do painel com status em chip | carregando, vazio, com músicas, erro | três presentes com datas reais do calendário (aniversário, namoro, Dia dos Pais) | vence o nome de quem recebe, em Young Serif | não testei 60 linhas nem nome muito longo | aprovada |
| Página do presente | [`screens/p-slug.html`](screens/p-slug.html) | [`screens/p-slug.png`](screens/p-slug.png) | sim: o nome de quem recebe em letra grande no fundo escuro, o recado, a música e a letra, e o convite no fim | página de convite aberta por link, sem conta | aberta e tocando, fechada antes de tocar, indisponível, não encontrada | recado e letra do mesmo pedido da Música pronta | vence o nome "Dona Dú"; depois o player | fotos são espaços reservados; a letra é estática (a sincronizada ficou fora do MVP) | aprovada |
| Pedidos (admin) | [`screens/admin-musicas.html`](screens/admin-musicas.html) | [`screens/admin-musicas.png`](screens/admin-musicas.png) | sim: falhas de geração e devoluções sobem com a ação que pedem na própria linha | tabela densa com filtro por status na URL e faixa de indicadores | carregando, vazio com filtro, com pedidos, erro | os indicadores somam as linhas da tabela (R$ 176,40 = 4 compras em reais sem a devolvida) | vence a tabela; as duas linhas com ação ficam destacadas | não desenhei o detalhe de um pedido | aprovada |

## Design

- **hallmark:** tema Spore, o que a Marca escolheu, com a versão `lab` (creme) no site e no painel e `cellar`
  (escuro) na página do presente. O `scaffold --brand --scope app` gravou `screens/tokens.css` e `screens/base.css`;
  preenchi as cores e as fontes com os valores do `brand.md` e acrescentei o bloco `.cellar`. Os carimbos de cada
  tela dizem a assinatura: o exemplo de Dona Dú na landing, a folha da letra no painel, o nome grande na página do
  presente e a tabela de pedidos no admin. A biblioteca de fotos não tinha cena de casa à noite que servisse, então
  as fotos ficaram como espaços reservados para as do comprador, e a landing se apoia na letra e no preço.
- **anti-ui-slop:** contrato por tela antes do HTML: a ação principal, a assinatura e os estados obrigatórios (os
  quatro de dados nas listas, e os estados de geração, recusa e pagamento no fluxo). O MCP da Uizze não está
  conectado, então nenhuma referência visual foi consultada; a coluna Evidência diz o padrão usado.
- **frontend-design e ui-ux-pro-max:** celular primeiro (390 px) nas telas do comprador, um passo por tela na
  entrevista, alvos de 44 px, botão principal de largura cheia no fim de cada tela.
- **design-taste-frontend:** a copy da landing segue a voz da Marca: concreta ("o bolo de fubá que queima em todo
  aniversário"), franca sobre a IA na seção "Perguntas francas", sem "experiência única".
- **sloplint:** 0 FAIL em todas as telas. O único aviso que ficou é o 23 na landing (o preço grande em rosa): o tema
  Spore diz que o preço é o único número que leva rosa, então mantive. Ao longo da rodada corrigi uma etiqueta acima
  do título no cartão do exemplo (FAIL 54), um espaçamento fora da escala (24a), um número dentro de um título (38iii)
  e a falta de algarismos tabulares nos preços.
- **Checagem final (anti-ui-slop e web-design-guidelines):** todo campo tem `label`, os botões só com ícone têm
  `aria-label`, os chips de escolha usam `aria-pressed`, a barra da entrevista é um `progressbar` com valores, e o foco
  usa o anel do tema. Olhando os prints, mudei três coisas: o preço da landing quebrava em duas linhas, o valor
  recebido no admin misturava reais e dólares numa célula só (virou duas), e os chips de status no admin repetiam o
  rosa do botão na mesma linha (voltaram ao neutro). Fica para o fork: ligar a dica de caracteres do recado ao campo
  com `aria-describedby`.

## Decisões tomadas nesta etapa

- O pacote Datas do ano (3 músicas) ficou fora do primeiro corte: o modelo escolhido o oferece depois da primeira
  compra, e ele entra quando houver compras para oferecer. A tela e a regra de créditos somariam cerca de 1 dia.
- Onboarding e o sino de notificações desligados: o comprador entra para fazer uma música, e os avisos que importam
  (música pronta, presente aberto) vão por e-mail. Login por link ligado, porque a prévia é limitada por e-mail.
  Analytics ligado, para medir a métrica de sucesso (prévia para compra e página aberta para prévia nova).

## Fora do MVP

- Entrega agendada para a data (tarefa agendada, 2 a 3 dias).
- Letra sincronizada com a música na página do presente.
- Pacote Datas do ano e calendário de datas.
- Vídeo com as fotos e a música.
- Versão da landing em 390 px desenhada à parte (o fork faz a versão responsiva no `/develop`).
