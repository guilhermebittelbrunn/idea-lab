---
etapa: screens
veredito: continue
data: 2026-12-14
resumo: "Aprovada: as 8 telas do MVP passaram na checagem das Telas, no tema da Visiporta. O domínio fechou em 4 entidades e 14,5 dias de construção, o que mantém o Tamanho do MVP em 3 de 5 e a nota em 25 de 35."
---

# Checagem das Telas: Visiporta

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-14
>
> Aprovada: as 8 telas do MVP passaram na checagem das Telas, no tema da Visiporta. O domínio fechou em 4 entidades e 14,5 dias de construção, o que mantém o Tamanho do MVP em 3 de 5 e a nota em 25 de 35.
>
> **Próximo passo:** a Simulação decide pela política se vale rodar o MiroFish; depois, a Decisão lê o dossiê inteiro.

## Domínio

Quatro entidades, todas do dono da conta: Sede (o QR, o prazo de guarda e a hora de saída automática), Anfitrião
(quem recebe o aviso), Termo (texto por idioma, com versão) e Visita (entrada, saída, versão do termo assinada,
traço da assinatura e data de exclusão). Visitante e anfitrião não têm conta. Recursos do core ligados: onboarding,
cobrança e e-mail; organizações, upload e notificações no sino ficaram desligados, porque uma sede tem uma
responsável e a assinatura é guardada como traço SVG, sem arquivo.

Três respostas a riscos que vinham das etapas anteriores:

- **Saída sem tablet:** o link de saída vai no e-mail da cópia e na tela de confirmação; quem esquece sai na hora
  de saída automática da sede, marcado como automático.
- **Visitante sem celular:** a recepção registra pela tela "Nova visita", na opção "Registrar ahora, sin móvil",
  e vira a tela para a pessoa assinar.
- **Promessa jurídica:** nenhuma tela diz que a assinatura vale como prova; a landing e a tela de assinatura dizem
  que o produto registra data, hora e o texto mostrado.

## Tamanho do MVP, refeito

Pela tabela da `core-stack.md`, com o que este domínio pede:

| O que | Dias |
| --- | --- |
| Página pública do QR e formulário de entrada | 1,5 |
| Assinatura na tela | 1,5 |
| E-mails ao anfitrião e ao visitante (cópia com link de saída) | 1 |
| Pré-registro por link | 1 |
| Lista de quem está dentro, com saída pelo link e pela recepção | 2 |
| Rotina diária: exclusão no prazo e saída automática (Vercel Cron) | 3 |
| Termo por idioma, com versão | 1 |
| Sede e anfitriões (dois recursos simples pelo `/new-crud`) | 2 |
| Registro pela recepção | 0,5 |
| Exportação CSV e lista para impressão pelo navegador | 0,5 |
| Cartaz A5 com o QR, página de impressão sem biblioteca de PDF | 0,5 |
| **Total** | **14,5** |

São 14,5 dias, abaixo do limite de 15 da nota 3, que é a da Triagem. Nada fora do core entra no fluxo
principal. A folga é de meio dia: qualquer recurso novo no MVP derruba o Tamanho para 2 e a ideia para 24.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Landing (es) | [es.html](screens/es.html) | [es.png](screens/es.png) | Sim: o hero é o registro de uma visita assinada, com o anfitrião avisado e a data de exclusão | Tema Furrow e o livro de visitas da portaria; sem arquivo de referências nesta rodada | Padrão, contato enviado e erro no envio desenhados | Preço real (€ 29 e € 290), sem logo, número ou depoimento inventado | Vence o título com "Probar 30 días sin tarjeta" | Só 1440 px e tema claro; pt e en não desenhadas | Aprovada |
| Entrada do visitante | [v-codigo.html](screens/v-codigo.html) | [v-codigo.png](screens/v-codigo.png) | Sim: lista de anfitriões pautada como o caderno, com aviso de que ninguém vê o registro anterior | Formulário de celular com rótulo dentro do campo, padrão do tema | Vazio, erro de validação, visita marcada, sede sem assinatura e carregando | Nomes e empresas espanholas plausíveis, sem "Acme" | Vence "Continuar al acuerdo" | Só 390 px | Aprovada |
| Termo e assinatura | [v-codigo-firma.html](screens/v-codigo-firma.html) | [v-codigo-firma.png](screens/v-codigo-firma.png) | Sim: aviso de dados no formato do artigo 13 do RGPD antes do termo, e a data de exclusão já calculada | Resolução da AEPD sobre folha de visitas (citada no `idea.md`) definiu a ordem aviso, termo, assinatura | Assinado, confirmado, sem assinatura, enviando e erro | Termo com três cláusulas de escritório de arquitetura | Vence "Firmar y entrar"; no confirmado, o horário de entrada | Traço da assinatura é desenho fixo; o gesto não foi testado | Aprovada |
| Saída do visitante | [v-salida-token.html](screens/v-salida-token.html) | [v-salida-token.png](screens/v-salida-token.png) | Sim: o cartão da visita com a saída em branco esperando o toque | Resposta ao risco "saída sem tablet" da Triagem | Pronto, saída registrada, link já usado e link inválido | Horas e local coerentes com as outras telas | Vence "Registrar salida ahora" | Só 390 px | Aprovada |
| Dentro agora | [app-dentro.html](screens/app-dentro.html) | [app-dentro.png](screens/app-dentro.png) | Sim: a lista de evacuação é a ação principal e toda linha mostra o termo assinado | Livro de portaria: hora de entrada em mono, linha dupla sobre o total | Com visitas, vazio, carregando e erro; nome longo de 47 caracteres na terceira linha | Sem número inventado de clientes; 7 visitas de um dia comum | Vence "Imprimir lista de evacuación" | A planta do escritório da marca ficou fora do MVP | Aprovada |
| Registro de visitas | [app-visitas.html](screens/app-visitas.html) | [app-visitas.png](screens/app-visitas.png) | Sim: coluna "Se borra el" e o aviso de quantas visitas saem na próxima semana | Cartão de caderno do tema para a visita aberta, com a assinatura | Com visitas, vazio, filtro sem resultado, carregando e erro; saída automática numa linha | Datas e versões do termo coerentes (v2 antes de 02/12) | Vence a tabela; a visita aberta é o segundo olhar | Paginação desenhada, não testada | Aprovada |
| Nova visita | [app-visitas-nueva.html](screens/app-visitas-nueva.html) | [app-visitas-nueva.png](screens/app-visitas-nueva.png) | Sim: ao lado do formulário, o e-mail que o visitante recebe, com o aviso de dados no rodapé | Pré-visualização do e-mail tirou a dúvida "o que o visitante vê" do painel | Vazio, erro de validação, enviando e link enviado | E-mail e horário reais do fluxo | Vence "Enviar enlace a Teresa" | O modo "Registrar ahora" está só no seletor, sem quadro próprio | Aprovada |
| Sede | [app-sede.html](screens/app-sede.html) | [app-sede.png](screens/app-sede.png) | Sim: o cartaz A5 aparece como vai ser impresso e colado na porta | Cartaz do QR, um dos dois objetos que a Marca mandou vencer | Configurada, sem anfitriões, salvando e erro ao salvar | Termos por idioma, com o inglês faltando, como numa conta real no início | Vence o cartaz com "Descargar cartel A5" | O editor do texto do termo não foi desenhado | Aprovada |

## Design

- **hallmark:** tema Furrow pedido pela Marca (manila, tinta, tangerina só como fundo com texto em tinta, verde
  para "dentro" e "termo assinado"). Telas do painel e do visitante no escopo App screens; a landing no fluxo de
  página, postura `stage`, com o registro da visita no lugar de foto. `tokens.css` preenchido com a paleta e as
  fontes do `brand.md`.
- **anti-ui-slop:** contrato por tela antes do HTML: uma ação vence, todo bloco de dados com carregando, vazio e
  erro, conteúdo do nicho. Sem acesso ao arquivo de referências da Uizze nesta rodada; a evidência é o tema e os
  objetos reais (livro de portaria, cartaz do QR, folha de evacuação).
- **frontend-design e ui-ux-pro-max:** tabela antes de cartão, controles de 40 a 48 px, alvos de 44 px no
  celular, números em fonte tabular.
- **design-taste-frontend:** a copy da landing fala com quem foi cobrado pelo DPO e diz o que o produto não
  promete.
- **sloplint:** 0 `FAIL` e 0 `REFLEX` nas oito telas. Os `WARN` que ficaram: a faixa tangerina do cartaz
  (`.poster-band`) passa de 5% do quadro na Sede e na landing, aceita porque é o cartaz impresso e a postura do
  carimbo é `committed`; a landing tem 464 palavras visíveis, 14 acima do limite, contando os estados do formulário
  de contato desenhados junto.
- **Checagem final e web-design-guidelines:** foco visível em todo controle (anel `#d84a00`), rótulo em todo
  campo, erro abaixo do campo com `aria-invalid`, nada que dependa só de cor (todo chip tem texto). A revisão dos
  prints corrigiu o horário do hero, que saía pequeno, a coluna do e-mail estreita em "Nova visita", a tabela
  apertada em "Visitas" e um botão cortado no cartão da visita.

## Fora do MVP

- Tela de preço, páginas de SEO (guias de RGPD e LGPD, comparação com o Vizito) e página de dados com o DPA:
  são páginas da landing que o core já monta, e o `seo.md` lista o conteúdo.
- Editor do texto do termo e assinatura da Stripe: o primeiro é um formulário do core; a segunda é o checkout e o
  portal prontos.
- Planta do escritório com os visitantes marcados: a Marca a propôs como superfície, mas ela pede desenho por sede
  e não entra na conta de 14,5 dias.
- Tema escuro e versões em português e inglês das telas: o core já traz os três idiomas e os dois temas; os
  prints mostram o espanhol, claro, que é o primeiro mercado.
