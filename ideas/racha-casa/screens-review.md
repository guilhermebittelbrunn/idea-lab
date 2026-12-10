---
etapa: screens
veredito: continue
data: 2026-12-10
resumo: As 8 telas do MVP foram redesenhadas a pedido do card, com a paleta da marca sobre branco quente, cartões com raio e títulos em caixa normal, e passaram no gate B. O MVP soma 14 dias pela core-stack, dentro das 3 semanas.
---

# Gate B: Racha Casa

> **Etapa:** Telas (`/screens`) · **Veredito:** continue · 2026-12-10
>
> As 8 telas do MVP foram redesenhadas a pedido do card, com a paleta da marca sobre branco quente, cartões com raio e títulos em caixa normal, e passaram no gate B. O MVP soma 14 dias pela core-stack, dentro das 3 semanas.
>
> **Próximo passo:** a Simulação leva o dossiê ao MiroFish, ou é pulada se a política mandar; depois a Decisão usa a nota 23 do scorecard.

## O que mudou nesta rodada

O pedido no card foi "refaça as telas, os layouts ficaram ruins, parecendo um site dos anos 2000". A primeira
versão seguia o tema Werkstatt ao pé da letra: fundo massa bege, fios pretos de 2 e 3 px fechando cada célula,
todo título em caixa alta e canto zero. Junto, isso lia como planilha impressa. As oito telas foram refeitas do
zero com a mesma casa de exemplo e os mesmos números:

- fundo branco quente e cartões claros com raio de 16 px, fio fino e sombra leve, no lugar das células de fio preto;
- títulos e valores em Jost 600 com caixa normal;
- selos claros para os estados ("Deve" em vermelho sobre rosa, "Recebe" em amarelo-escuro sobre creme, "Pago" em verde);
- barra superior branca com abas em pílula e o seletor de casa como botão arredondado;
- iniciais dos moradores em círculos, com amarelo para quem organiza;
- outros estados de cada tela em cartões separados abaixo de uma linha tracejada, cada um com o nome do estado.

O Painel ganhou o quadro de saldos como lista: cada morador com uma barra que vai para a esquerda (deve) ou para a
direita (recebe), e uma coluna lateral com os três Pix do fechamento e as últimas contas. A página do morador
ficou com um cartão vermelho de cantos arredondados, o botão "Copiar Pix" em branco e a conta aberta logo abaixo.

A paleta, as fontes e o tom continuam os do `brand.md`. O raio, a caixa alta e as superfícies mudaram, e o ajuste
ficou registrado no fim da seção "Aparência" do `brand.md` e no bloco `brand` do `kickoff.json` (`radius: md`,
`style: friendly`).

Todas as telas usam a mesma casa de exemplo: o Apê da Augusta, com quatro moradores (Bruna, que organiza, Caio, Júlia e Rafael) e as contas de dezembro de 2026. Os valores fecham entre si: total de R$ 5.136,41, os saldos somam zero, e os três Pix do fechamento são os mesmos do painel e da página do morador. O código Pix da página do morador é um BR Code válido, com CRC, montado sobre uma chave aleatória que não existe.

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Criar a casa | [screens/casa-nova.html](screens/casa-nova.html) | [screens/casa-nova.png](screens/casa-nova.png) | Sim: cada modo de divisão vem com o aluguel em reais, e a chave Pix entra junto com o nome | Pulada: sem chave da Uizze; a decisão veio da `core-stack.md` (onboarding do core antes) | Vazio, erro de validação, salvando e sucesso | Casa e moradores de exemplo, nenhum número de marketing | Vence o "Criar a casa" vermelho no pé do formulário | Só 1440 px; o celular não foi renderizado | Aprovada |
| Painel do mês | [screens/casa.html](screens/casa.html) | [screens/casa.png](screens/casa.png) | Sim: a lista de quem deve e quem recebe, com a barra de cada morador pendendo para dever ou receber, é o objeto do produto | Pulada; o quadro segue a tabela de contas na geladeira do `brand.md` | Carregando, vazio, mês fechado e erro | Valores calculados pela regra do rateio, centavos com quem pagou | Vence o total de R$ 5.136,41, depois os saldos; os 3 Pix ficam na coluna lateral | Seletor de casa desenhado como botão, sem o menu aberto; 1440 px só | Aprovada |
| Contas do mês | [screens/casa-contas.html](screens/casa-contas.html) | [screens/casa-contas.png](screens/casa-contas.png) | Sim: fixas e variáveis separadas, com quem pagou e quem fica de fora em cada linha | Pulada; tabela é o padrão do painel do core | Fixa sem valor atualizado, vazio, carregando e erro | Contas comuns de apartamento em São Paulo | Vence o "Lançar conta"; os totais dos grupos vêm em seguida | Excesso (nome longo de conta) não foi desenhado | Aprovada |
| Lançar conta | [screens/casa-contas-nova.html](screens/casa-contas-nova.html) | [screens/casa-contas-nova.png](screens/casa-contas-nova.png) | Sim: a prévia ao vivo mostra Caio a R$ 0,00 porque viajou | Pulada | Vazio, porcentagens fora de 100%, renda faltando, salvando e sucesso | Mercado de R$ 642,18 dividido por 3 | Vence a prévia da parte de cada um | A gaveta a partir do painel não foi desenhada, só a página | Aprovada |
| Moradores | [screens/casa-moradores.html](screens/casa-moradores.html) | [screens/casa-moradores.png](screens/casa-moradores.png) | Sim: chave Pix, renda só para quem organiza e o link de cada um | Pulada | Sem chave Pix para receber, vazio, carregando e erro | Chaves mascaradas, links com código aleatório | Vence a tabela; o aviso de chave faltando se destaca no estado | A troca do link (confirmação) não foi desenhada | Aprovada |
| Fechamento do mês | [screens/casa-fechamento.html](screens/casa-fechamento.html) | [screens/casa-fechamento.png](screens/casa-fechamento.png) | Sim: três Pix que zeram a casa, cada um com link, lembrete no WhatsApp, e-mail e marcar pago | Pulada; o menor número de transferências vem da regra do domínio | Pronto para fechar, tudo pago, plano grátis bloqueado e erro | O plano mostra R$ 9,90 e R$ 2,48 por pessoa numa casa de quatro, contas do `pricing.md` | Vence o valor de cada Pix | O texto do lembrete no WhatsApp está no `brand.md`, não na tela | Aprovada |
| Parte do morador | [screens/m-codigo.html](screens/m-codigo.html) | [screens/m-codigo.png](screens/m-codigo.png) | Sim: valor no cartão vermelho, "Copiar Pix" em branco logo abaixo e a conta aberta logo abaixo | Pulada; segue o primeiro ponto de contato 2 do `brand.md` | Tem a receber, nada a acertar, já pago, mês aberto e link inválido | BR Code válido sobre chave fictícia | Vence o R$ 1.003,66, depois o botão de copiar | Renderizada só a 390 px | Aprovada |
| Histórico | [screens/casa-historico.html](screens/casa-historico.html) | [screens/casa-historico.png](screens/casa-historico.png) | Sim: meses com total, número de Pix e situação, e o CSV | Pulada | Plano grátis bloqueado (mês desfocado), vazio, carregando e erro | Três meses de exemplo, desde setembro | Vence o "Exportar CSV" e a lista de meses | Paginação não desenhada; poucos meses no MVP | Aprovada |

## Design

- **hallmark:** escopo App screens, gênero `modern-minimal`, com a paleta e as fontes da marca. `tokens.css` reescrito com o fundo `#F6F3EE`, superfícies `#FFFDFA`, fios `#E6E0D6` e `#CFC6B8`, raio de 16 px nos cartões e 10 px nos controles, sombra em dois níveis e as versões claras do vermelhão, do amarelo e do verde. Barra superior com cinco abas, sem barra lateral, porque são menos de sete destinos. O `sloplint` saiu limpo nas 7 telas do painel (0 FAIL, 0 REFLEX, 0 WARN) depois de trocar espaçamentos soltos por tokens, tirar o selo de dentro do título do Fechamento e parar a transição da borda de foco.
- **REFLEX/WARN justificado:** a página do morador mantém um aviso, a regra 23 (cor de destaque em área grande no `.hero`). O cartão vermelho com o valor é o primeiro ponto de contato 2 do `brand.md` e o único bloco de cor da tela.
- **anti-ui-slop:** contrato por tela antes do HTML: um elemento vence (o total no Painel, o valor do Pix no Fechamento e na página do morador, a prévia no Lançar conta) e os estados que os dados alcançam ficam abaixo, com nome. Sem a Uizze nesta máquina; as referências continuam as do `brand.md` (Nubank e Mercado Pago para valores).
- **frontend-design e ui-ux-pro-max:** tabelas dentro de cartão para listas (Contas, Moradores, Histórico), controles de 32 a 48 px, números tabulares, segmentado para tipo e divisão, pílulas com inicial para escolher quem pagou e quem fica de fora. Cor só com função, e todo estado de cor também tem texto.
- **design-taste-frontend:** a copy fala como colega de casa e não promete confirmar o Pix ("O app não confirma o Pix: marque como pago quando o dinheiro cair na conta").
- **web-design-guidelines:** link para pular ao conteúdo, `label` em todo campo (visível ou `visually-hidden`), `aria-live` na prévia do rateio, `role="alert"` nos erros, `aria-busy` nos carregamentos, `role="progressbar"` no "1 de 3 Pix pagos", `translate="no"` na marca, nas chaves e no código Pix, foco ultramar visível.

Os prints foram tirados com o `chrome-headless-shell` do Playwright (`CHROME_PATH`): o Brave e o Chrome for Testing travam no modo headless nesta máquina. Todos foram abertos e conferidos; nesta conferência saíram o desalinhamento do campo Valor, o total da prévia quebrando em duas linhas, a coluna de valor desalinhada no Fechamento e a chave Pix cortada em Criar a casa. O tema escuro e o celular das telas do painel ficam para o `/test` do produto.

## Tamanho do MVP com o domínio fechado

A triagem contou 10 dias e deu nota 4. Com as entidades, fluxos e regras desta etapa, a conta pela
[`core-stack.md`](../../.claude/core-stack.md) fica assim:

| Item | Dias |
| --- | --- |
| Casa, Morador e Conta pelo `/new-crud` | 4 |
| Contas fixas copiadas ao abrir o mês, sem agendador | 1,5 |
| Rateio igual, por porcentagem e por renda, com exceção por morador | 2 |
| Fechamento com o menor número de transferências | 1,5 |
| Página pública do morador por link | 1,5 |
| Pix copia e cola estático (BR Code) | 0,5 |
| Marcar transferência paga | 0,5 |
| Lembrete por link `wa.me` | 0,5 |
| Template de e-mail do lembrete | 0,5 |
| Histórico e exportação em CSV | 1 |
| Plano Casa lançado como conta fixa | 0,5 |
| **Total** | **14** |

São 14 dias, dentro das 3 semanas do gate. A nota de Tamanho cai de 4 para 3, porque entraram no plano Casa
coisas que a triagem não somou: marcar pago, lembrete, e-mail e CSV. Com isso, a nota do scorecard iria de 24
para 23. O veredito da triagem já era `kill` sobreposto por quem arrastou o card, então a mudança não reabre o
gate A, mas o `/decide` deve usar 23.

Nenhum item de "fora do core" entrou no fluxo principal. A baixa do Pix é manual, e o lembrete é um botão, sem
agendador e sem API do WhatsApp.

## Decisões de domínio

- A casa é uma entidade própria do organizador, não a organização do core. O morador não tem conta: ele usa o
  link da própria parte. Assim `organizations` fica desligado, e ninguém precisa se cadastrar para pagar.
- `notifications` foi desligado. O sino do painel não serve ao fluxo principal; o lembrete sai por WhatsApp e
  e-mail.
- O lembrete é manual, disparado pelo organizador no fechamento. O lembrete automático exigiria Vercel Cron (2 a
  3 dias) e fica fora do MVP.

## Fora do MVP

- Tela própria de planos: a assinatura usa a página de preços e o checkout da Stripe que o core já tem, com a
  chamada para o plano dentro do Fechamento e do Histórico.
- Seletor e gestão de várias casas além do seletor no Painel do mês.
- Lembrete automático agendado e WhatsApp por API.
- Confirmação automática do Pix.
- Conta de login para o morador e convite por e-mail.
- Leitura de conta por foto, viagens com várias moedas e app nativo.
