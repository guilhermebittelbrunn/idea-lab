---
etapa: screens
veredito: continue
data: 2026-12-10
resumo: As 8 telas do MVP estão desenhadas em HTML com a marca (Werkstatt, vermelhão e amarelo, canto zero) e passaram no gate B. O MVP soma 14 dias pela core-stack, dentro das 3 semanas; nada fora do core no fluxo principal.
---

# Gate B: Racha Casa

> **Etapa:** Telas (`/screens`) · **Veredito:** continue · 2026-12-10
>
> As 8 telas do MVP estão desenhadas em HTML com a marca (Werkstatt, vermelhão e amarelo, canto zero) e passaram no gate B. O MVP soma 14 dias pela core-stack, dentro das 3 semanas; nada fora do core no fluxo principal.
>
> **Próximo passo:** a Simulação leva o dossiê ao MiroFish, ou é pulada se a política mandar; depois a Decisão usa a nota 23 do scorecard.

Todas as telas usam a mesma casa de exemplo: o Apê da Augusta, com quatro moradores (Bruna, que organiza, Caio, Júlia e Rafael) e as contas de dezembro de 2026. Os valores fecham entre si: total de R$ 5.136,41, os saldos somam zero, e os três Pix do fechamento são os mesmos do painel e da página do morador. O código Pix da página do morador é um BR Code válido, com CRC, montado sobre uma chave aleatória que não existe.

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Criar a casa | [screens/casa-nova.html](screens/casa-nova.html) | [screens/casa-nova.png](screens/casa-nova.png) | Sim: cada modo de divisão vem com o aluguel em reais, e a chave Pix entra junto com o nome | Pulada: sem chave da Uizze; a decisão veio da `core-stack.md` (onboarding do core antes) | Vazio, erro de validação, salvando e sucesso | Casa e moradores de exemplo, nenhum número de marketing | Vence o "Criar a casa" vermelho no pé do formulário | Só 1440 px; o celular não foi renderizado | Aprovada |
| Painel do mês | [screens/casa.html](screens/casa.html) | [screens/casa.png](screens/casa.png) | Sim: o quadro de quem deve e quem recebe, uma célula por morador, é o objeto do produto | Pulada; o quadro segue a tabela de contas na geladeira do `brand.md` | Carregando, vazio, mês fechado e erro | Valores calculados pela regra do rateio, centavos com quem pagou | Vence o total de R$ 5.136,41, depois os saldos coloridos | Seletor de casa desenhado como botão, sem o menu aberto | Aprovada |
| Contas do mês | [screens/casa-contas.html](screens/casa-contas.html) | [screens/casa-contas.png](screens/casa-contas.png) | Sim: fixas e variáveis separadas, com quem pagou e quem fica de fora em cada linha | Pulada; tabela é o padrão do painel do core | Fixa sem valor atualizado, vazio, carregando e erro | Contas comuns de apartamento em São Paulo | Vence o "Lançar conta"; os totais dos grupos vêm em seguida | Excesso (nome longo de conta) não foi desenhado | Aprovada |
| Lançar conta | [screens/casa-contas-nova.html](screens/casa-contas-nova.html) | [screens/casa-contas-nova.png](screens/casa-contas-nova.png) | Sim: a prévia ao vivo mostra Caio a R$ 0,00 porque viajou | Pulada | Vazio, porcentagens fora de 100%, renda faltando, salvando e sucesso | Mercado de R$ 642,18 dividido por 3 | Vence a prévia da parte de cada um | A gaveta a partir do painel não foi desenhada, só a página | Aprovada |
| Moradores | [screens/casa-moradores.html](screens/casa-moradores.html) | [screens/casa-moradores.png](screens/casa-moradores.png) | Sim: chave Pix, renda só para quem organiza e o link de cada um | Pulada | Sem chave Pix para receber, vazio, carregando e erro | Chaves mascaradas, links com código aleatório | Vence a tabela; o aviso de chave faltando se destaca no estado | A troca do link (confirmação) não foi desenhada | Aprovada |
| Fechamento do mês | [screens/casa-fechamento.html](screens/casa-fechamento.html) | [screens/casa-fechamento.png](screens/casa-fechamento.png) | Sim: três Pix que zeram a casa, cada um com link, lembrete no WhatsApp, e-mail e marcar pago | Pulada; o menor número de transferências vem da regra do domínio | Pronto para fechar, tudo pago, plano grátis bloqueado e erro | O plano mostra R$ 9,90 e R$ 2,48 por pessoa numa casa de quatro, contas do `pricing.md` | Vence o valor de cada Pix | O texto do lembrete no WhatsApp está no `brand.md`, não na tela | Aprovada |
| Parte do morador | [screens/m-codigo.html](screens/m-codigo.html) | [screens/m-codigo.png](screens/m-codigo.png) | Sim: valor em célula vermelha, "Copiar Pix" grande e a conta aberta logo abaixo | Pulada; segue o primeiro ponto de contato 2 do `brand.md` | Tem a receber, nada a acertar, já pago, mês aberto e link inválido | BR Code válido sobre chave fictícia | Vence o R$ 1.003,66, depois o botão de copiar | Renderizada só a 390 px | Aprovada |
| Histórico | [screens/casa-historico.html](screens/casa-historico.html) | [screens/casa-historico.png](screens/casa-historico.png) | Sim: meses com total, número de Pix e situação, e o CSV | Pulada | Plano grátis bloqueado (mês desfocado), vazio, carregando e erro | Três meses de exemplo, desde setembro | Vence o "Exportar CSV" e a lista de meses | Paginação não desenhada; poucos meses no MVP | Aprovada |

## Design

- **hallmark:** tema da marca, Werkstatt `putty` do `brand.md`, no escopo App screens. `tokens.css` do `scaffold --brand --scope app` preenchido com a paleta e as fontes da marca (Jost 700 em caixa alta nos títulos e valores, Karla no texto, fios de 2 e 3 px, canto zero). Barra superior com cinco destinos, sem barra lateral, porque são menos de sete. O `sloplint` saiu limpo nas 8 telas (0 FAIL, 0 REFLEX, 0 WARN), depois de trocar faixas laterais por fio inteiro ou quadrado vermelho, valores soltos por tokens e um rótulo em caixa alta por Karla.
- **anti-ui-slop:** contrato por tela antes do HTML: um elemento vence, os estados que os dados alcançam (carregando, vazio, erro e os da regra de negócio) ficam abaixo do estado principal, com nome. Sem a Uizze nesta máquina; as referências ficaram no `brand.md`.
- **frontend-design e ui-ux-pro-max:** tabelas antes de cartões, controles de 36 a 44 px, números tabulares, cor só com função: vermelhão para quem deve e para a ação principal, amarelo para quem recebe e para "pago", ultramar só no foco. Todo estado de cor também tem texto ("Deve", "Recebe", "Pendente").
- **design-taste-frontend:** a copy fala como colega de casa, sem promessa de confirmar o Pix ("O app não confirma o Pix: marque quando o dinheiro cair na conta").
- **web-design-guidelines:** a checagem final acrescentou link para pular ao conteúdo, `name` e `autocomplete` nos campos, `aria-live` nos avisos de erro e sucesso, `translate="no"` na marca e no código Pix, `theme-color` e reticências de um caractere. Os prints foram refeitos depois e conferidos um a um.

Os prints foram tirados com o Chromium headless do Playwright (`CHROME_PATH`), porque o Brave instalado trava no modo headless nesta máquina. O tema escuro (`blackboard`) e o celular das telas do painel ficam para o `/test` do produto.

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
