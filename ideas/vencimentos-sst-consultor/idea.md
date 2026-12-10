---
id: vencimentos-sst-consultor
title: Controle de vencimentos de NR e ASO para consultor de SST
status: proposed
etapa: idea
veredito: continue
data: 2026-12-05
---

# Controle de vencimentos de NR e ASO para consultor de SST

> Para o técnico de segurança que cuida de dez pequenas empresas ao mesmo tempo: um painel que mostra, em
> cada cliente, qual treinamento ou exame vence este mês, e um relatório pronto para mandar ao dono.

## Problema

Pequenas empresas (construção, indústria leve, transporte, comércio com depósito) terceirizam a segurança
do trabalho para um técnico autônomo ou uma consultoria pequena. Esse profissional controla, para cada
funcionário de cada cliente, a validade dos treinamentos de NR (NR-10, NR-35, NR-33, NR-11...), do ASO
periódico e de documentos como a ficha de EPI. Hoje faz isso numa planilha por cliente.

Quando algo vence sem ninguém perceber, o funcionário trabalha irregular, o cliente fica exposto a multa
e a processo se houver acidente, e o consultor perde credibilidade e, às vezes, o contrato. A conferência
é semanal e toma horas quando a carteira passa de dez empresas; o erro custa caro.

## Público

Técnicos de segurança do trabalho autônomos e consultorias de SST com até 5 pessoas, que atendem de 5 a
50 empresas pequenas. Quem usa e paga é o consultor. O cliente recebe o relatório e pode ter acesso só de
leitura. Idioma e país de partida: português, Brasil.

## Solução

O menor produto que resolve:

1. cadastro de empresas clientes e dos funcionários de cada uma, com importação por planilha;
2. catálogo de treinamentos e exames com a periodicidade padrão de cada NR, que o consultor ajusta por
   cliente;
3. registro de cada treinamento ou ASO feito, com a data e o certificado anexado;
4. painel geral e por cliente: vencidos, vencendo em 30 dias, em dia;
5. alerta semanal por e-mail para o consultor e relatório de conformidade em PDF por cliente.

Fica de fora do MVP: envio de eventos ao eSocial, emissão de ASO, PGR ou PCMSO, plataforma de cursos EAD
e controle de estoque de EPI.

## Por que agora

A Portaria MTE nº 1.419/2024 incluiu os riscos psicossociais no gerenciamento de riscos ocupacionais do
capítulo 1.5 da NR-1. A vigência foi prorrogada pela Portaria MTE nº 765/2025 e passou a valer, com
possibilidade de multa, em 26 de maio de 2026 ([Agência Brasil, 05/2026](https://agenciabrasil.ebc.com.br/saude/noticia/2026-05/novas-regras-sobre-saude-mental-no-trabalho-entram-em-vigor);
[CRC-SP](https://online.crcsp.org.br/portal/noticias/noticia.asp?c=10845)). O Ministério do Trabalho
disse que não haverá novo adiamento ([Contábeis](https://www.contabeis.com.br/noticias/76472/nr-1-entra-em-fase-de-fiscalizacao-e-pressiona-empresas/)).

Com isso, pequenas empresas que nunca deram atenção à SST passaram a procurar consultor, e o consultor
precisa atender mais clientes com a mesma equipe. Além disso, desde 2021 o eSocial recebe os dados de cada
ASO pelo evento S-2220 ([gov.br/esocial](https://www.gov.br/esocial/pt-br/noticias/nota-orientativa-04-2021-traz-alteracoes-no-prazo-para-envio-dos-eventos-s-2220-e-s-2240)),
o que deixa um exame periódico atrasado visível para a fiscalização.

## Monetização hipotética

O consultor paga assinatura conforme o número de empresas clientes: R$ 79 por mês até 10 empresas e
R$ 149 por mês até 30. Ele pode repassar parte do valor ao cliente como "monitoramento de conformidade".
É hipótese; o `/monetize` valida.

## Riscos que o /triage deve olhar

- Sistemas grandes de SST, como SOC e RSData, atendem clínicas e consultorias e podem já cobrir o caso
  multiempresa. É preciso mostrar que são caros ou complexos demais para o autônomo.
- A aquisição depende de comunidades de técnicos de segurança (grupos, LinkedIn, Instagram) e de buscas
  como "planilha de controle de treinamentos NR". O `/triage` deve medir essa demanda.
- O produto guarda dados de saúde de funcionários (ASO), que a LGPD classifica como dados sensíveis.
