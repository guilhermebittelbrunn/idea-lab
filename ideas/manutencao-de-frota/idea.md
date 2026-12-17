---
id: manutencao-de-frota
title: Frota em Dia
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: "Rascunho pronto: manutenção por km e data, checklist do motorista por link e vencimentos para frotas de 5 a 50 veículos, a US$ 3 por veículo. O Fleetio já cobra US$ 4 a 5 e tem espanhol desde 2024, então o diferencial é o link sem app e os documentos de cada país."
---

# Frota em Dia

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem · 2026-12-11
>
> Rascunho pronto: manutenção por km e data, checklist do motorista por link e vencimentos para frotas de 5 a 50
> veículos, a US$ 3 por veículo. O Fleetio já cobra US$ 4 a 5 e tem espanhol desde 2024, então o diferencial é o
> link sem app e os documentos de cada país.
>
> **Próximo passo:** a Triagem confere os concorrentes locais (Drivvo, Fletaro, Odoo grátis) e se o motorista
> preenche mesmo o checklist por link.

> Para o dono ou gestor de uma frota de 5 a 50 veículos: o motorista manda o checklist e o km pelo celular, por
> um link, e o sistema avisa a revisão e o documento antes de vencer e soma o custo de cada veículo.

"Frota em Dia" é nome de trabalho. O nome visível sai da Marca (`/brand`), e precisa funcionar em espanhol, que é
o primeiro mercado.

## Problema

Distribuidoras, empresas de assistência técnica, construtoras e equipes de vendas com 5 a 50 veículos controlam
troca de óleo, pneus, revisões e documentos numa planilha. Os documentos mudam de país para país: licenciamento,
IPVA e seguro no Brasil; ITV na Espanha; verificación vehicular e tenencia no México; revisão técnico-mecânica e
SOAT na Colômbia; IPO em Portugal.

Três coisas dão errado com frequência:

- a revisão passa do km porque ninguém atualizou a quilometragem na planilha;
- um documento vence, e o veículo é multado ou fica parado num posto de fiscalização;
- o defeito que o motorista notou na segunda chega ao gestor só quando o veículo quebra.

O custo é um veículo parado (dia de serviço perdido, entrega remarcada), a multa e o conserto maior que a
manutenção preventiva teria evitado. A conferência é semanal, e a atualização do km depende de alguém perguntar a
cada motorista.

## Público

Paga o dono da empresa ou o gestor da frota (em empresa pequena, costuma ser o próprio dono ou alguém do
administrativo). O motorista usa pelo celular, por um link, sem criar conta. A oficina que atende a frota pode
receber o aviso de revisão, mas não paga no MVP.

O público é um só: empresa com frota própria de 5 a 50 veículos leves ou utilitários. Transportadora de carga
pesada, locadora e frota acima de 50 veículos ficam fora, porque compram rastreamento e telemetria.

## Mercados-alvo

- Espanhol primeiro: México, Espanha e Colômbia, depois Argentina e Chile. Na Espanha o Fleetio é citado como
  a melhor opção de manutenção para controlar a ITV, mas cobra em dólar; o concorrente local que aparece, o
  Fletaro, vende GPS junto, a partir de 10 a 16,90 € por veículo por mês e com permanência de 18 meses. No México,
  o que aparece na busca é rastreamento (Motive, Geotab, Fleetrun) com preço só por cotação. Pagamento: cartão via
  Stripe nos dois; OXXO no México fica para o `/monetize` conferir.
- Português depois: Brasil e Portugal. No Brasil o concorrente direto é o Drivvo, que tem plano de gestão de
  frotas com lembrete por km e data e formulário de inspeção, e o resto do mercado é rastreador. O core já
  entrega Pix e Boleto pela Stripe (com a ressalva de elegibilidade do Pix no `PAYMENTS.md`).
- Inglês por último: EUA, Reino Unido, Canadá e Austrália. O problema é o mesmo, mas Fleetio e Simply Fleet
  dominam com avaliações boas, e o diferencial de documentos por país vale menos lá. O idioma não sai: entra como
  expansão.

O que muda em cada mercado é o catálogo de documentos (nome, periodicidade e, em alguns casos, calendário pelo
final da placa) e o meio de pagamento.

## Solução

O menor produto que resolve:

1. cadastro de veículos com placa, km atual e documentos com data de validade; o catálogo de tipos de documento
   já vem preenchido para o país da empresa (ITV, verificación, licenciamento, IPO, SOAT);
2. planos de manutenção por km e por data (óleo a cada 10 mil km ou 6 meses, por exemplo), com aviso por e-mail
   ao gestor antes de vencer;
3. checklist diário ou semanal do motorista por link, sem conta: km atual, itens de verificação e foto do defeito;
   o km informado atualiza o veículo e pode disparar o aviso de revisão;
4. registro de gastos por veículo (oficina, pneus, combustível) e custo por km;
5. painel: o que vence nesta semana, o que está vencido e os defeitos abertos.

Fica de fora: rastreamento GPS, telemetria, cartão de combustível, ordem de serviço com a oficina, estoque de peças,
aviso por WhatsApp via API e app nativo. O calendário automático pelo final da placa também fica fora do MVP: a
data de validade é digitada.

Conta do pedido para o Tamanho do MVP, que a Triagem confere com a [`core-stack.md`](../../.claude/core-stack.md):
veículos e documentos 1,5 dia, planos por km e data 2, checklist por link com foto 1,5, avisos agendados 2,5
(o core não tem agendador), gastos 1. São 8,5 dias.

## Por que agora

Não há lei nova que obrigue a compra. O que mudou foi o comportamento: o motorista de frota pequena tem smartphone
e recebe tudo por link no WhatsApp, o que deixa o checklist possível sem instalar app. E o próprio Fleetio lançou o
app do motorista em espanhol em julho de 2024 e depois a versão web, porque parte grande dos motoristas e técnicos
das frotas que ele atende fala espanhol ([Fleetio, 2024](https://www.fleetio.com/blog/fleetio-go-spanish);
[Fleetio Updates](https://updates.fleetio.com/fleetio-web-now-available-in-spanish-VcJcQ), consulta em
2026-12-11). Isso mostra que o motorista hispânico usa a ferramenta, mas também derruba a ideia, que vinha no
pedido, de que o Fleetio não atende em espanhol.

## Diferencial

A planilha é grátis, mas não avisa a revisão, não recebe o checklist do motorista e não soma o custo por veículo
sozinha. Os concorrentes pagos fazem isso, então o diferencial contra eles precisa ser outro:

- **O motorista não instala nada.** Fleetio Go, Drivvo e Simply Fleet pedem que o motorista baixe o app e entre
  com usuário. Aqui ele abre um link fixo do veículo, informa o km e marca o checklist em um minuto. O km que ele
  digita é o que alimenta o aviso de revisão; na planilha, esse dado nunca chega.
- **Documentos do país já cadastrados.** ITV, verificación, licenciamento, IPO e SOAT vêm prontos, com o nome e a
  periodicidade de cada país. O Fleetio trata tudo como "renewal reminder" genérico, e a planilha depende de quem
  montou.
- **Português e meio de pagamento local.** Não achei versão em português do Fleetio nem do Simply Fleet, e os dois
  cobram em dólar no cartão. A Triagem confere.
- **Preço menor** (US$ 3 contra US$ 4 a 5 do Fleetio) entra como argumento de apoio, nunca como o motivo da troca.

Contra os grátis: o Simply Fleet é grátis só até 5 veículos e em inglês. O Odoo Fleet é grátis como o "app único"
do Odoo Online, com usuários ilimitados, mas é um módulo de ERP, sem checklist do motorista por link e sem planos
por km, até onde a página mostra. O Drivvo grátis é para uso pessoal.

## Primeiros clientes

- Busca de cauda longa, com a planilha como isca: "planilla control de mantenimiento de flota excel", "control
  de ITV flota", "planilha controle de frota", "planilha manutenção preventiva frota". A página oferece a planilha
  grátis e mostra o que ela não faz (aviso, checklist do motorista). A Triagem precisa ver quem ocupa a primeira
  página: nas buscas de hoje apareceram artigos do Geotab e da Produttivo.
- Oficinas mecânicas como parceiras: cada oficina atende várias frotas pequenas e ganha com a revisão feita no
  prazo. Hipótese: a oficina indica o produto e recebe o aviso da revisão do cliente. Venda à mão no começo, que a
  Triagem pesa em Operação.
- Loop do produto: cada motorista recebe o link com a marca do produto, e motorista de uma empresa costuma ter
  trabalhado em outra. É um loop fraco, porque o motorista não compra; serve de reforço, não de canal principal.

## Vantagem de quem faz

Nenhuma informada no pedido. Sem acesso a frotas, oficinas ou associações de transporte, a Aquisição barata depende
só da busca.

## Quem já cobra

Consulta em 2026-12-11.

| Produto | Preço | Onde atua | Onde não atua |
| --- | --- | --- | --- |
| Fleetio | Essential US$ 4 (anual) a US$ 5 (mensal) por veículo por mês, mínimo de 5 veículos; Professional US$ 7; Premium US$ 10. 247 avaliações no Capterra, nota 4,7 | Global, inglês e espanhol (app do motorista e web) | Português não encontrado; cobra em dólar; onboarding em espanhol incerto |
| Simply Fleet | Grátis até 5 veículos; depois a partir de US$ 3 por veículo por mês | Global, inglês | Espanhol e português não encontrados |
| Drivvo | Plano Gestão de frotas pago, com teste de 15 dias; preço não publicado | Brasil e América Latina, português e espanhol | Exige o app no celular do motorista |
| Fletaro | De 10 € a 16,90 € por veículo por mês (fontes divergem), com permanência de 18 meses | Espanha | Vende com GPS; não é só manutenção |
| Quartix | 8,99 € a 12,99 € por veículo por mês | Espanha e Europa | É rastreamento |
| Motive, Geotab, Fleetrun, Vecon | Só por cotação | México e América Latina | Rastreamento e telemetria para frotas maiores |

**De graça:** a planilha (há modelos prontos em Excel e Google Sheets), o Simply Fleet até 5 veículos e o Odoo
Fleet como app único do Odoo Online.

Fontes: [Fleetio, preços](https://fleetio.com/pricing);
[Capterra, Fleetio](https://www.capterra.com/p/120855/Fleetio/pricing/);
[Fleetio em espanhol](https://help.fleetio.com/en_US/fleetio-go-in-spanish-for-administrators);
[tech.co, Simply Fleet](https://tech.co/fleet-management/fleetio-review);
[Drivvo, gestão de frotas](https://drivvo.com/en/fleet-management/);
[Drivvo, planos na wiki](https://wiki.drivvo.com/drivvo-or-gestao-de-frotas/modulos/percurso);
[Capterra, Fletaro](https://www.capterra.es/software/1098424/Fletaro);
[Hackceleration, flotas pymes](https://hackceleration.com/es/labs/mejor/software-gestion-flotas-pymes);
[Softabase, flotas pequeñas](https://softabase.com/es/guides/gestion-flotas-pequenas-empresas);
[Odoo, fórum sobre o app grátis](https://www.odoo.com/forum/help-1/can-i-purchase-fleet-app-only-143039);
[Motive, mantenimiento](https://gomotive.com/es-mx/productos/mantenimiento-de-flotas/).

## Monetização hipotética

Paga a empresa, por assinatura mensal: US$ 3 por veículo por mês, com mínimo de US$ 15 (5 veículos). Uma frota de
10 veículos paga US$ 30 por mês (R$ 171), ou US$ 360 no primeiro ano (R$ 2.056). No mínimo, são US$ 180 por ano
(R$ 1.028). A receita cresce com a frota e se repete todo mês, porque o aviso e o checklist são de uso contínuo.

Câmbio: US$ 1 = R$ 5,71 em 2026-12-09
([brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)).

O preço fica abaixo do Fleetio e acima da faixa de 4 a 6 € que a Softabase estima para plataformas só de
manutenção na Espanha, ou seja, há espaço para cobrar mais na Espanha. O `/monetize` valida o preço por mercado e
o plano grátis, se houver.

## Avisos das lições

- **`substituto-gratis`** (`vencimentos-sst-consultor`, reprovada com 23 de 35 e 0 de 20 compradores simulados):
  controle de vencimento sozinho perde para a planilha. Esta ideia só se sustenta pelo que a planilha não faz: o km
  que chega do motorista e o checklist com foto. A Triagem precisa ver se o comprador simulado troca a planilha por
  isso; se o painel rápido disser que "o motorista não vai preencher", a ideia repete o resultado.
- **`mercado-cheio`** (`orcamento-por-link`, reprovada com 22 de 35): o espaço que a ideia via livre já tinha dono,
  com plano grátis melhor. Aqui o Fleetio já atende em espanhol e o Drivvo já atende em português, e há dois grátis
  (Simply Fleet até 5 e Odoo). Antes de dar nota, a Triagem confere o preço do Drivvo e o que o plano grátis de cada
  um faz.
- **`so-preco`** (`caderneta-fiado-pix`, reprovada com 21 de 35): cobrar menos que o Fleetio não basta. O motivo
  da troca tem de ser o link sem app e os documentos do país.
- **`copia-facil`** (seis ideias): o Fleetio pôs espanhol em 2024 e pode pôr português; o checklist por link é
  fácil de copiar. O que se acumula com o uso é o histórico de km, gastos e defeitos de cada veículo, que dificulta
  a saída, e o catálogo de documentos por país.
- **`sem-canal`** (três ideias): o canal principal é busca, e a primeira página tem artigos de Geotab e Produttivo.
  A parceria com oficinas é hipótese sem teste.
- **`ticket-baixo`** fica evitado: com US$ 180 a US$ 360 por ano e cobrança mensal que cresce com a frota, a
  receita por cliente passa do piso de US$ 30.

## Perguntas em aberto

Nenhuma para esta etapa. "Frota em Dia" segue como nome de trabalho, e o nome visível sai da Marca (`/brand`). O
público tem uma leitura só: paga a empresa com a frota, o motorista usa sem conta.
