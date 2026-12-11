---
id: vigilancia-de-marca
title: Marca Vigiada
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Painel de vigilância da RPI para contador, despachante e escritório pequeno com 20 a 200 marcas na carteira: fila de oposição com prazo, aviso de exigência e relatório com a marca do escritório. R$ 59 por mês até 50 marcas.
---

# Marca Vigiada

> Versão lapidada em 2026-12-11, vinda da variante `escritorio` (23 de 35 na triagem anterior; a ideia original, para o dono único de marca, fez 21). A versão anterior está no git e no `refine.md`.

Para o contador, o despachante ou o escritório pequeno de marcas com 20 a 200 marcas de clientes na carteira: toda
semana o painel lê a Revista da Propriedade Industrial (RPI), cruza com todas as marcas da carteira e entrega uma
fila de pedidos parecidos, com o prazo de 60 dias da oposição contado, o aviso das exigências que vencem e a taxa do
INPI. Um relatório mensal em PDF com a marca do escritório vai ao cliente.

"Marca Vigiada" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

O INPI não avisa o titular quando entra um pedido parecido com a marca dele. O pedido sai na RPI, semanal, e dali
correm 60 dias para a oposição ([Âmbito Jurídico](https://ambitojuridico.com.br/como-monitorar-minha-marca-registrada/);
[Migalhas](https://www.migalhas.com.br/depeso/461037/marca-registrada-exige-vigilancia-o-que-o-inpi-nao-garante),
consultados em 2026-12-10). Perdido o prazo, a nulidade custa R$ 850 contra R$ 360 da oposição
([tabela do INPI](https://www.gov.br/inpi/pt-br/servicos/custos-e-pagamento/NovaTabeladeRetribuiesINPI_MARCAS_Final_20_dez_25.pdf)).
Exigência de mérito não cumprida em 60 dias arquiva o pedido, sem recurso
([guia básico do INPI](https://www.gov.br/inpi/pt-br/servicos/marcas/arquivos/guia-basico/Guiabsicodemarcas.pdf),
2026-12-11).

Quem tem 30 clientes com marca não consegue conferir a RPI de cada semana contra 30 nomes e suas variações. Muitos
titulares só controlam a data da prorrogação ([Monitor Mercantil](https://monitormercantil.com.br/descuido-no-monitoramento-de-marcas/)).
O INPI recebeu quase 505 mil pedidos em 2025, a maioria de MEI e pequenas empresas
([LexLegal](https://lexlegal.com.br/?p=55242)), e o prazo de decisão foi de 7 para 19 meses
([TCU](https://portal.tcu.gov.br/imprensa/noticias/tcu-analisa-sistema-para-solicitar-registro-de-marca-de-produto-no-inpi)).

## Público

Quem paga: contador com clientes que têm marca própria, despachante de marca e escritório pequeno de PI no Brasil,
com 20 a 200 marcas. O dono de uma marca só fica de fora do plano pago: o painel não tem versão para ele.

## Mercados-alvo

- **Português, Brasil (lançamento).** RPI semanal, prazo de 60 dias, cobrança em reais com Pix e cartão.
- **Português, Portugal; espanhol, México e Espanha (expansão, a conferir).** Boletim, Gaceta e BOPI são outras
  fontes de dados; a triagem anterior não confirmou formato legível por máquina nem demanda com número.
- **Inglês (fora do lançamento).** EUA e Reino Unido já têm serviços de vigilância estabelecidos.

## Solução

1. Organização do escritório com membros e importação da carteira por planilha (marca, número do processo, classes,
   cliente).
2. Importação semanal da RPI de marcas em XML
   ([manual do XML](https://www.gov.br/inpi/pt-br/backup/servicos/arquivos/rpi_xml_marcas_versao_103.pdf)).
3. Busca por semelhança entre os pedidos da semana e toda a carteira: grafia, som em português, marca contida,
   mesma classe ou vizinha.
4. Fila de oposição: cada pedido parecido com cliente, motivo, prazo final e taxa do INPI (R$ 360 ou R$ 180).
5. Aviso das exigências, despachos e prorrogações da carteira, com prazo.
6. Relatório mensal em PDF com a marca do escritório, para mandar ao cliente.

Fica de fora: protocolar oposição, parecer de colidência, marca figurativa por imagem, domínio e redes, outros
países. O app mostra dado público e prazo; a decisão de opor é do titular ou do agente ou advogado dele. Sem
comissão por indicação.

## Diferencial

Pouco, e dito sem rodeio: Nicio, Wallip e Monitor Brasil já cruzam carteira e cobram de R$ 59 a R$ 330 por mês
([páginas dos serviços, 2026-12-10](ideas/vigilancia-de-marca/founder/competitors.md)). A proposta é o mesmo piso de
preço com a fila de oposição e o relatório com a marca do escritório inclusos, e a comparação por som e grafia em
português, que um teste cego em semanas reais da RPI precisa provar melhor.

## Primeiros clientes

Contadores e despachantes por comunidade e indicação; busca por "software de vigilância de marcas para escritório".
Nenhum compromisso prévio de escritório existe: é hipótese para a triagem medir.

## Monetização hipotética

Assinatura por faixa de marcas: R$ 59 por mês até 50 marcas e R$ 129 até 150 (cerca de US$ 11 e US$ 24), anual com
dois meses grátis. Câmbio aproximado; o `/monetize` valida.

## Avisos das lições

`mercado-cheio`, `substituto-gratis`, `so-preco`, `sem-canal` e `copia-facil`, todos da triagem anterior. Esta versão
entra com preço de paridade e sem diferença provada; a triagem precisa dizer se o painel e o relatório bastam.

## Perguntas em aberto

Nenhuma para quem acompanha o board.
