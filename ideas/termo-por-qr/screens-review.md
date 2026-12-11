---
etapa: screens
veredito: continue
data: 2026-12-11
resumo: "Aprovada: 8 telas desenhadas e aprovadas no gate de design, da ficha que o cliente assina no celular ao PDF para o fiscal. O MVP continua em 9,5 dias (nota 4), sem nada fora do core; o plano Estúdio passou a usar as organizações do core."
---

# Gate B: Inkfirma

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: 8 telas desenhadas e aprovadas no gate de design, da ficha que o cliente assina no celular ao PDF para o
> fiscal. O MVP continua em 9,5 dias (nota 4), sem nada fora do core; o plano Estúdio passou a usar as organizações
> do core.
>
> **Próximo passo:** o `/simulate` decide pela política se roda o MiroFish sobre este dossiê; depois, o `/decide`
> lê as telas junto com o resto.

## Domínio

O `kickoff.json` agora tem 6 entidades (Estúdio, Versão da ficha, Cliente, Ficha assinada, Responsável,
Exportação), 4 fluxos (primeira venda, cliente menor, fiscalização, texto novo), 12 regras e 8 telas. Os documentos
gerados estão em [`PRODUCT.md`](PRODUCT.md), [`DOMAIN.md`](DOMAIN.md), [`SCREENS.md`](SCREENS.md) e
[`DESIGN-PROMPT.md`](DESIGN-PROMPT.md).

Recursos do core ligados: onboarding, pagamentos, organizações, notificações, e-mails e analytics. Organizações
entrou porque o [`pricing.md`](pricing.md) promete ao plano Estúdio até 6 profissionais com acesso próprio, e o core
já traz equipe com convite. Upload ficou desligado: o traço da assinatura e o PDF ficam no próprio registro.

A conta de tamanho da [`core-stack.md`](../../.claude/core-stack.md) não mudou desde a triagem: editor com versão
(2) + página pública com anamnese (1,5) + fluxo do menor com link (1,5) + PDF (1,5) + arquivo, busca e exportação
(1,5) + tinta e lote (0,5) + prazo de guarda e exclusão (1) = 9,5 dias, nota 4. Nada de "fora do core" entrou no
fluxo principal; o aviso de 30 dias antes do fim do prazo de guarda é a única rotina agendada e fica para depois
do MVP (com 3 anos de prazo, a primeira ficha só vence em 2029). Por isso o [`variants.md`](variants.md) não
precisou de variante nova.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Landing | [screens/landing.html](screens/landing.html) | [screens/landing.png](screens/landing.png) | Sim: a ficha assinada com o carimbo e a pasta de papel contra o PDF do fiscal só servem a estúdio | Busca de referências pulada (sem Uizze); forma tirada do `draw` da hallmark (Workbench, herói Corridor) | Página estática; estados não se aplicam | Preços do `pricing.md`; nenhum número, logo ou depoimento inventado | O título e o botão "Testar 30 dias grátis" vencem | Cartaz do QR é um espaço reservado; sem foto de estúdio real | Aprovada |
| Ficha do cliente (assinatura) | [screens/f-estudio.html](screens/f-estudio.html) | [screens/f-estudio.png](screens/f-estudio.png) | Sim: anamnese de tatuagem, versão do termo e selo "feito com Inkfirma" | Sem referência externa; segue a regra de formulário curto da hallmark | Preenchendo, alerta de saúde, menor, enviando, assinada, link inválido, estúdio pausado | Nomes, telefones e remédio fictícios no formato brasileiro | O botão "Assinar ficha" | Área de assinatura desenhada sem JavaScript; os "Sim/Não" serão rádios de verdade no app | Aprovada |
| Assinatura do responsável | [screens/f-estudio-responsavel-token.html](screens/f-estudio-responsavel-token.html) | [screens/f-estudio-responsavel-token.png](screens/f-estudio-responsavel-token.png) | Sim: a ficha do menor só de leitura e o parentesco | Sem referência externa | Lendo, assinada, link expirado | Prazo de 48 horas igual ao das regras e ao da tela Hoje | O botão "Assinar como responsável" | Mesmo limite da área de assinatura | Aprovada |
| Hoje | [screens/hoje.html](screens/hoje.html) | [screens/hoje.png](screens/hoje.png) | Sim: a lista do dia com hora, alerta de saúde e "Aguardando responsável" | Sem referência externa; padrão de app da hallmark (tabela antes de cards) | Com fichas, vazio, carregando, erro | 7 assinadas e 1 aguardando, iguais às linhas da tabela | A tabela das fichas; a coluna "Antes de começar" vem em segundo | Tablet de balcão não desenhado; 1440 só | Aprovada |
| Arquivo de clientes | [screens/clientes.html](screens/clientes.html) | [screens/clientes.png](screens/clientes.png) | Sim: filtros "Só menores" e "Com alerta de saúde" respondem ao fiscal | Sem referência externa | Lista, busca sem resultado, vazio, carregando | Os 5 resultados contêm "lar" de verdade | O campo de busca | Paginação não desenhada (5 de 5) | Aprovada |
| Ficha assinada | [screens/clientes-id-fichas-ficha-id.html](screens/clientes-id-fichas-ficha-id.html) | [screens/clientes-id-fichas-ficha-id.png](screens/clientes-id-fichas-ficha-id.png) | Sim: o carimbo, o hash do texto e o registro de tinta e lote | Sem referência externa | Assinada, aguardando responsável, salvando, erro ao gerar PDF | Guarda até 11/12/2029 bate com 3 anos | A ficha com o carimbo; "Baixar PDF" é a ação | O PDF em si não foi desenhado | Aprovada |
| Editor da ficha | [screens/ficha.html](screens/ficha.html) | [screens/ficha.png](screens/ficha.png) | Sim: versões travadas com o número de fichas de cada uma | Sem referência externa | Rascunho, diferença, publicada, erro de validação | 212 + 87 + 15 = 314 fichas, o mesmo total da exportação | "Publicar versão 4", liberado só com a revisão marcada | O texto de exemplo não é modelo jurídico | Aprovada |
| QR e exportação | [screens/balcao.html](screens/balcao.html) | [screens/balcao.png](screens/balcao.png) | Sim: cartaz A5 do balcão e pacote para a vigilância | Sem referência externa | Pronto, gerando, pronta, período sem fichas | Período desde a primeira ficha (04/09/2026) e 314 fichas | "Gerar exportação" e "Baixar para imprimir", um por painel | O QR do print é um padrão de mentira; o app gera o real | Aprovada |

## Design

- **hallmark:** tema Dose da Marca, com as cores e as fontes do `brand.md` no `tokens.css` (papel `#faf7ef`, verde
  `#007948`, menta `#a9e8c6`; Schibsted Grotesk, Instrument Sans e DM Mono para hora, ficha e versão). Painel no
  escopo App screens (barra no topo com 4 destinos, tabela antes de cards); landing pelo `draw` 47ec12, com
  Workbench, herói Corridor e rodapé de frase. A assinatura visual é o carimbo verde girado com a hora.
- **anti-ui-slop:** contrato por tela na tabela acima, com os estados de cada uma desenhados abaixo do estado
  principal. O serviço Uizze não está ligado nesta máquina, então a busca de referências foi pulada.
- **frontend-design e ui-ux-pro-max:** densidade de painel (controles de 40px, alvo de 44px), uma ação primária por
  região e o celular a 390px com botões de 52px.
- **design-taste-frontend:** a copy da landing fala de balcão, pasta e fiscal, com título de 7 palavras; a promessa
  sobre a vigilância ficou no tom da marca ("confirme com a vigilância local"), sem garantir aceite.
- **sloplint:** 0 FAIL nas 8 telas. Um REFLEX que fica: o 26b (sem estilo `:disabled`) aparece no `tokens.css`
  porque o lint lê o arquivo de tokens sozinho; as telas do painel estilizam `.btn:disabled`. Avisos que ficam:
  dois estilos de botão (o secundário já é contorno), o espaço reservado do cartaz sem o script de troca (as telas
  não têm JavaScript) e 450 palavras na landing, no limite.
- **Checagem final (anti-ui-slop e web-design-guidelines):** foco visível em todo link, botão e campo; contraste
  dos pares da marca em AA ou mais; campos com rótulo. Mudou nesta checagem: números que não batiam entre telas
  (assinadas de hoje, período da exportação, hora do link do responsável), o carimbo que cobria texto em duas telas,
  um rótulo antes do título que o lint pegou como eyebrow e o select cortado no editor.

## Prints

Os prints saíram com o `chrome-headless-shell` do Playwright (`CHROME_PATH`), porque o Brave desta máquina trava no
modo headless e o Google Chrome não está instalado.

## Fora do MVP

- Aviso de fim do prazo de guarda (tarefa agendada; a primeira ficha só vence em 2029).
- Tela própria de modo tablet do balcão: o MVP usa a mesma página da ficha aberta no tablet.
- Desenho do PDF da ficha e do pacote de exportação.
- Configurações do estúdio (nome, endereço da ficha, prazo de guarda) e equipe: vêm das telas do core
  (onboarding e organizações).
- Agenda, CRM, livro de registro autenticado, assinatura ICP-Brasil e modelos jurídicos por estado.
