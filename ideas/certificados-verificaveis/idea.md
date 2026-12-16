---
id: certificados-verificaveis
title: Certificados Verificáveis
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Rascunho pronto para a Triagem. Certificado de treinamento com página de validação, botão do LinkedIn e aviso de vencimento que leva o aluno de volta à reciclagem, por US$ 19 por mês; o Certifier só tem aviso de vencimento a partir de cerca de US$ 76 por mês.
---

# Certificados Verificáveis

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem · 2026-12-11
>
> Rascunho pronto para a Triagem. Certificado de treinamento com página de validação, botão do LinkedIn e aviso
> de vencimento que leva o aluno de volta à reciclagem, por US$ 19 por mês; o Certifier só tem aviso de
> vencimento a partir de cerca de US$ 76 por mês.
>
> **Próximo passo:** a Triagem confere se o plano grátis do Certifier (250 certificados por ano, com página de
> validação) e o certificado grátis do Hotmart Club já bastam para quem emite, e se a reciclagem paga a assinatura.

> Para a empresa de treinamento, a escola e o organizador de evento que emitem certificados no Canva: cada
> certificado sai em lote a partir de uma planilha, tem uma página pública que prova que é verdadeiro, vai ao
> LinkedIn com um clique e, quando vence, chama o aluno para a turma de reciclagem.

## Problema

Empresa de treinamento (inclusive as que dão os treinamentos de NR no Brasil), escola de idiomas, produtor de
curso ao vivo e organizador de evento fazem o certificado no Canva ou no Google Slides e mandam um por e-mail. A
cada turma isso leva horas, sai nome errado, e o reenvio volta para quem emitiu sempre que o aluno perde o arquivo.
Um PDF se falsifica em minutos, e quem contrata o aluno não tem onde conferir.

No treinamento obrigatório o custo é maior. A NR-01 exige que o certificado traga conteúdo programático, carga
horária, data, local, instrutores e a assinatura do responsável técnico (item 1.7.1.1,
https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-01-atualizada-2025-i.pdf,
consulta em 2026-12-11). Treinamentos como NR-10 e NR-35 vencem e precisam ser refeitos, e quem controla a data
hoje é a planilha da empresa contratante ou do consultor. A empresa de treinamento perde a venda da reciclagem
quando ninguém lembra o aluno.

## Público

Paga quem emite: empresa de treinamento, escola de idiomas, produtor de curso ao vivo ou presencial e organizador
de evento. Recebe o aluno ou participante, que não cria conta.

O infoprodutor que vende pela Hotmart é uma leitura mais fraca do público: o Hotmart Club já emite certificado de
conclusão automaticamente dentro da área de membros
(https://help.hotmart.com/pt-br/article/115003666771/como-configurar-um-certificado-para-o-meu-curso-, consulta em
2026-12-11), e a Kiwify também tem certificado na área de membros
(https://help.kiwify.com/en/article/how-to-configure-a-certificate-17hmpx5). Por isso o rascunho começa pelo
treinamento presencial ou ao vivo, onde a plataforma de curso não emite nada. O `/market` escolhe o nicho de
entrada com o painel completo.

## Mercados-alvo

Português primeiro, depois espanhol e inglês.

- **pt (Brasil e Portugal):** no Brasil, as NRs criam o volume e a validade (treinamento que vence). A Doity emite
  certificado só dentro do próprio evento (https://doity.com.br/organize/eventos). Portugal tem formação
  obrigatória em segurança no trabalho, que o `/market` precisa checar com fonte.
- **es (México, Espanha, Colômbia, Argentina e Chile):** no México, a empresa emite a constância DC-3 de cada
  capacitação e registra a lista no SIRCE da STPS (https://www.buk.mx/blog/stps-dc3-formato-guia-llenado-registro,
  https://dof.gob.mx/nota_detalle_popup.php?codigo=5124925, consulta em 2026-12-11). É o equivalente mais próximo
  das NRs e pede um modelo DC-3 pronto. Na Espanha, a formação em prevenção de riscos laborais tem o mesmo papel,
  ainda sem fonte aqui.
- **en (EUA, Reino Unido, Canadá e Austrália):** o mercado mais cheio. Certifier, Sertifier, Accredible, Credly,
  CertifyMe e Certopus vendem em inglês e em dólar. Fica como expansão, não como lançamento.

O pagamento muda por país: Pix e cartão no Brasil, cartão e OXXO no México. O `/monetize` confere o que a Stripe
cobra em cada um.

## Solução

O MVP:

- modelo do certificado com o logo, os campos da turma e, no Brasil, os campos que a NR-01 exige; no México, o
  modelo DC-3;
- importação da lista por CSV e geração do PDF em lote;
- página pública de validação para cada certificado, com QR code no PDF;
- botão "Adicionar ao LinkedIn" e reenvio feito pelo próprio aluno, que busca pelo e-mail;
- validade opcional e aviso de vencimento por e-mail ao aluno 30 dias antes, com o link da próxima turma de
  reciclagem que o emissor cadastrou.

Fica de fora: editor livre de design, Open Badges, integração com plataformas de curso, assinatura digital
ICP-Brasil e envio ao SIRCE.

## Por que agora

A nova redação da NR-01 entrou em vigor em 26 de maio de 2026, com os riscos psicossociais no gerenciamento de
riscos (https://agenciabrasil.ebc.com.br/saude/noticia/2026-05/novas-regras-sobre-saude-mental-no-trabalho-entram-em-vigor,
https://www.contabeis.com.br/noticias/76472/nr-1-entra-em-fase-de-fiscalizacao-e-pressiona-empresas/). A
fiscalização faz as empresas juntar evidência de treinamento, e um certificado que se confere por link é
evidência mais fácil de mostrar que um PDF solto. Do outro lado, o LinkedIn aceita credenciais com link de
verificação, e o aluno quer mostrar o curso no perfil.

## Diferencial

O Canva e o Google Slides geram o PDF de graça, mas não validam, não reenviam e não sabem quando o certificado
vence. Validar sozinho também não diferencia: o plano grátis do Certifier dá página de validação e LinkedIn até 250
certificados por ano, e o app Course Certificates do Wix dá página de validação e QR code até 10 por mês
(https://certifier.io/pricing, https://pt.wix.com/app-market/114efbb7-6d12-46af-adc5-231e61c7b792, consulta em
2026-12-11).

O que o produto faz que esses não fazem:

- **O vencimento vira venda.** O aviso vai ao aluno com o link da turma de reciclagem do próprio emissor. A
  planilha só avisa quem a mantém; aqui a empresa de treinamento recebe o aluno de volta. No Certifier, QR code e
  lembrete de vencimento só aparecem a partir do plano Professional, que a página de preços mostra entre US$ 76 e
  US$ 89 por mês (https://certifier.io/pricing, consulta em 2026-12-11; a página mostra valores conflitantes).
- **O certificado já sai no formato da norma.** Campos da NR-01 no Brasil e o modelo DC-3 no México, em português
  e espanhol. Os concorrentes pagos falam inglês e têm modelos genéricos.
- **Serve a quem a plataforma de curso não atende:** turma presencial, ao vivo ou evento, fora da área de membros
  da Hotmart e da Kiwify.

Cobrar menos que o Certifier ajuda, mas não basta como argumento (ver "Avisos das lições").

## Primeiros clientes

- **Loop do produto:** cada página de validação e cada certificado postado no LinkedIn mostram a marca a alunos,
  a empresas que contratam e a outros emissores.
- **Busca de cauda longa:** "modelo de certificado NR 35", "certificado NR 10 o que precisa ter", "formato DC-3" e
  "constancia DC-3 en línea". Na busca sobre a DC-3 feita para este rascunho, os primeiros resultados foram blogs
  de quem vende curso e de RH (capacitaciondepersonal.com.mx, buk.mx, crehana.com), sem ferramenta dedicada. O
  `/seo` mede a primeira página de cada termo.
- **Comunidades:** grupos de técnicos de segurança do trabalho e de empresas de treinamento de NR, e grupos de
  produtores de curso ao vivo.

## Vantagem de quem faz

Nenhuma informada no pedido.

## Quem já cobra

Consulta em 2026-12-11.

| Produto | Preço | Onde não atua |
| --- | --- | --- |
| Certifier (https://certifier.io/pricing) | Grátis até 250 certificados por ano; pagos com valores conflitantes na página: Starter de US$ 49 a US$ 58 por mês, Professional de US$ 76 a US$ 89 (QR code e lembrete de vencimento só daqui para cima). G2: cerca de 535 avaliações, nota 4,6, com queixa sobre o preço para quem passa pouco do limite grátis (https://www.g2.com/products/certifier/reviews) | Só inglês; sem modelo de NR ou DC-3 |
| Sertifier (https://www.capterra.com/p/229583/Sertifier/pricing/) | Fontes divergem: Pro a US$ 25 por mês no Capterra, Essentials a US$ 75 no Crozdesk | Inglês, foco em empresas grandes |
| Certify'em (https://sites.google.com/certifyem.com/certifyem/pricing) | Gold US$ 7,99 por mês; Platinum US$ 12,99 por mês ou US$ 129,99 por ano, único com QR de validação | Depende do Google Forms e do Workspace; sem LinkedIn nem vencimento |
| Course Certificates do Wix (https://pt.wix.com/app-market/114efbb7-6d12-46af-adc5-231e61c7b792) | Grátis até 10 por mês; Starter US$ 5,99 e Pro US$ 11,99 por mês, segundo a descrição | Só para site Wix; não manda e-mail |
| Edutin (https://edutin.com/br/precos-para-empresas) | Cobra por certificado, dentro dos cursos dela | Não emite certificado do curso de terceiros |
| Doity (https://doity.com.br/organize/eventos) | Grátis em evento gratuito de até 500 participantes | Só dentro da plataforma de eventos dela |

O que resolve de graça: Canva e Google Slides com mala direta (sem validação), o Hotmart Club e a Kiwify para quem
vende por elas, e os planos grátis do Certifier e do Wix, que já validam.

## Monetização hipotética

Assinatura de quem emite: US$ 19 por mês (R$ 108) ou US$ 149 por ano (R$ 851). No primeiro ano, de US$ 149 a US$ 228
por cliente (R$ 851 a R$ 1.302). Câmbio de US$ 1 = R$ 5,71 em 2026-12-09
(https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af).

A conta fica de pé com a empresa de treinamento, que emite toda semana e vende reciclagem. O organizador de evento
emite uma ou duas vezes por ano e tende a pagar um mês e cancelar; para ele, um pacote por evento acima de US$ 30
é a hipótese a testar no `/monetize`. Um plano grátis, se houver, precisa ficar abaixo do que o Certifier dá (250
por ano), ou o produto perde para ele.

## Avisos das lições

- **`substituto-gratis`** (as oito ideias do portfólio, em especial `vencimentos-sst-consultor`, que reprovou com 23
  de 35 porque "a planilha grátis resolve" o vencimento de NR). Aqui há três substitutos grátis: o Canva, o
  certificado das plataformas de curso e os planos grátis do Certifier e do Wix, que já validam. A ideia precisa
  mostrar que o aviso de vencimento traz o aluno de volta à reciclagem do emissor, coisa que a planilha do
  consultor não faz, e que uma empresa de treinamento típica passa de 250 certificados por ano.
- **`so-preco`** (`caderneta-fiado-pix`, `orcamento-por-link`): "custa menos da metade do Certifier" não sustenta a
  nota. O motivo de compra é o formato da norma em pt e es e a reciclagem vendida.
- **`mercado-cheio`** (quatro ideias): em inglês o mercado está cheio. O lançamento em pt e es depende de não haver
  ferramenta local forte; a Triagem procura uma brasileira e uma mexicana com preço antes de dar nota.
- **`copia-facil`** (seis ideias): a Hotmart, a Kiwify ou o Certifier traduzido copiam a página de validação em
  semanas. O que se acumula é o histórico de certificados de cada emissor e as páginas públicas já indexadas, que
  custam a migrar.
- **`ticket-baixo`** (cinco ideias): vale para o organizador de evento que emite uma vez por ano, resolvido acima com
  pacote por evento ou com foco na empresa de treinamento.
