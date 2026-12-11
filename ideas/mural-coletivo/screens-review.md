---
etapa: screens
veredito: continue
data: 2026-12-11
resumo: Aprovada. As 8 telas do MVP do Ovacio passaram na checagem de design, com o tema Coral da marca e o sloplint sem falha. O tamanho refeito dá 14 dias de construção (nota 3 de 5 em Tamanho do MVP, igual à Triagem).
---

# Gate B: Ovacio

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada. As 8 telas do MVP do Ovacio passaram na checagem de design, com o tema Coral da marca e o sloplint sem falha. O tamanho refeito dá 14 dias de construção (nota 3 de 5 em Tamanho do MVP, igual à Triagem).
>
> **Próximo passo:** o `/simulate` decide pela política se vale rodar o MiroFish com estas telas; depois, a Decisão leva o tamanho de 14 dias e o risco do plano Equipe sem comprador.

As telas estão em inglês e em dólar, porque o lançamento é nos EUA e no Canadá (`market.md`). O exemplo que atravessa
todas é o mesmo: Dana, de People Ops da Northwind Studio, junta os recados de despedida da Maya, que saem na sexta,
18 de dezembro, às 9h. Pessoas, empresa e e-mails são fictícios.

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Landing | [screens/index.html](screens/index.html) | [screens/index.png](screens/index.png) | Sim: a carta da Maya na mesa, com recados em volta e "Delivered" prensado em coral | Tema Coral e Paperless Post (envelope), do `brand.md`; Uizze não está na sessão | Página estática; o estado de entrega aparece no próprio herói | Preços do `pricing.md` (US$ 0, 7, 25 e 149; CAD ao lado); nenhum número de cliente inventado | O título e o botão "Start a card" vencem | Só 1440 px; 390 px não renderizado | Aprovada |
| Novo mural | [screens/cards-new.html](screens/cards-new.html) | [screens/cards-new.png](screens/cards-new.png) | Sim: as 7 ocasiões num trilho e a prévia do que o time vê | Tema Coral (controle em trilho) | Vazio, erro de validação (data passada, e-mail incompleto) e enviando | Nome, e-mail, data e fuso reais do exemplo | O formulário; o botão de criar fecha a leitura | Seletor de data e de hora nativos ficam para o código | Aprovada |
| Meus murais | [screens/cards.html](screens/cards.html) | [screens/cards.png](screens/cards.png) | Sim: a linha entregue leva o carimbo prensado e a coluna de recados mostra "de quantos convidados" | Tema Coral | Carregando, vazio e erro | Murais do exemplo, coerentes com as outras telas (Daniel com 10 recados, Luis pelo plano Equipe) | A tabela; o nome de quem recebe abre cada linha | Paginação não desenhada (cabe na primeira página) | Aprovada |
| Mural do organizador | [screens/cards-id.html](screens/cards-id.html) | [screens/cards-id.png](screens/cards-id.png) | Sim: os recados como fichas na mesa, um escondido, e a lista de quem falta com a hora do lembrete | Tema Coral (fichas de papel sobre a mesa) | Sem recados, limite do grátis, entregue e erro | Recados escritos para a ocasião; um recado impróprio mostra a moderação | O link para copiar, depois a mesa de recados | Ação de esconder sem confirmação desenhada (é reversível) | Aprovada |
| Desbloquear mural | [screens/cards-id-upgrade.html](screens/cards-id-upgrade.html) | [screens/cards-id-upgrade.png](screens/cards-id-upgrade.png) | Sim: o título fala do recado do Ben que está esperando, não de planos | Planos do `pricing.md` | Padrão, com crédito do pacote e pagamento recusado | Preços e o que cada plano inclui, como no `pricing.md` | O mural completo, já marcado, e o botão de pagar US$ 7 | O texto do botão não muda com a escolha (precisa de script; fica para o código) | Aprovada |
| Escrever recado | [screens/c-slug.html](screens/c-slug.html) | [screens/c-slug.png](screens/c-slug.png) | Sim: a capa diz para quem é, quem organiza e a hora da entrega, e que a Maya não vê antes | Tema Coral (capa em papel algodão) | Formulário, enviado, falha no envio, mural entregue e mural grátis cheio | Exemplo de recado e recados dos colegas | A capa, depois o campo do recado | Só 390 px; foto enviada não desenhada | Aprovada |
| Revelação | [screens/r-token.html](screens/r-token.html) | [screens/r-token.png](screens/r-token.png) | Sim: o envelope aberto com a carta puxada e "Delivered Dec 18" prensado, sem confete | Paperless Post (envelope), do `brand.md` | Aberto, envelope fechado e link inválido | 27 recados, 4 visíveis; o PDF e o "Start a card for someone" no fim | "Maya, 27 people wrote to you." | Recado com foto e animação de abertura não desenhados | Aprovada |
| Equipe | [screens/team.html](screens/team.html) | [screens/team.png](screens/team.png) | Sim: a linha do tempo das próximas datas, cada uma ligada ao mural que começa sozinho, e o texto do que o Ovacio guarda | Objeção de dados do `market.md` (12 de 50 compradores) | Vazio, prévia da importação, erro na planilha e com pessoas | 84 pessoas, aniversário sem o ano, teste de 30 dias | A linha do tempo "Coming up" | Remoção sem confirmação desenhada | Aprovada |

## Design

- **hallmark:** tema da marca (Coral, do `brand.md`), com `theme.mjs scaffold --brand --scope app` e os tokens preenchidos com a paleta
  e as fontes da marca (Hanken Grotesk e Geist Mono para números). As 7 telas de produto seguem o escopo de telas de app; a landing
  segue o fluxo de página, com herói em duas colunas. Sem ninguém no teclado, a skill não perguntou nada.
- **anti-ui-slop:** contrato de cada tela escrito antes do HTML: quem usa, a tarefa principal e os estados obrigatórios (a coluna
  Estados acima). A referência paga da Uizze não está ligada nesta sessão, então nenhuma tela real foi consultada; as decisões
  vieram do tema e do dossiê.
- **frontend-design e ui-ux-pro-max:** tabela antes de cartões nas listas, controles de 40 a 48 px, uma só receita de botão
  principal por tela e largura de 390 px nas duas páginas que quem escreve e quem recebe abrem no celular.
- **design-taste-frontend:** a copy segue a voz do `brand.md` ("Start a card", "28 people wrote to you"): frases curtas, sem
  exclamação e sem tom de festa no luto e na despedida.
- **sloplint:** 0 `FAIL`, 0 `REFLEX` e 0 `WARN` nas 8 telas. O que ele apontou e foi corrigido: a palavra "unlock" no botão,
  o branco puro do texto do botão (trocado por um branco quente), aspas retas, um espaçamento fora da escala, rótulos longos sem
  `nowrap` e preço grande sem algarismos tabulares.
- **web-design-guidelines (checagem final):** `lang`, título e descrição em toda tela; todo campo com `label`; foco visível em
  botões, links, campos e opções; erro ligado ao campo por `aria-describedby`; abas de filtro e trilho de ocasiões navegáveis por
  teclado. Sem mudança a fazer depois dela.
- **Prints:** tirados com o `capture.mjs`. O Brave da máquina trava no modo headless sem monitor ativo, então os prints saíram
  com o Chromium headless do Playwright já instalado (`CHROME_PATH`).

## Tamanho do MVP, refeito

Mural com convidados e moderação 2 + página do recado com foto 1,5 + revelação 1,5 + rotina agendada (entrega, lembrete e
criação automática) 2,5 + três e-mails 1,5 + PDF pela folha de impressão do navegador 0,5 + importar planilha 1,5 + criação
automática da Equipe 2 + limite do grátis e créditos do pacote 1 = **14 dias, nota 3**. Login, cobrança pela Stripe, upload de
foto e e-mail contam zero (`core-stack.md`). Nada "fora do core" entrou no fluxo principal. O PDF sai da impressão do navegador
em vez de uma biblioteca nova; com a biblioteca seriam 15 dias, ainda dentro das 3 semanas.

## Fora do MVP

- Admin: o do core basta (usuários e vendas do mês).
- Página de preços separada e cobrança: a landing mostra os planos e o checkout é o da Stripe, no core.
- GIF, vídeo e áudio nos recados; integração com Slack, Teams e HRIS; cartão impresso; vaquinha; app nativo.
- Organizações com vários administradores no plano Equipe.
- Interface em português e espanhol: o core já traz os idiomas, e a tradução entra quando a ideia chegar a esses mercados.
