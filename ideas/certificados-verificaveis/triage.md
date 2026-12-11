---
etapa: triage
veredito: kill
nota: 24
data: 2026-12-11
motivo: nota 24 de 35 (mínimo 25): o plano grátis do Certifier já valida e manda ao LinkedIn, 0 de 20 compradores simulados assinam e nenhuma versão alternativa passa de 24.
resumo: "Reprovada: nota 24 de 35 (mínimo 25). O plano grátis do Certifier já valida e manda ao LinkedIn, e 0 de 20 compradores simulados assinam: Disposição a pagar 2 de 5. A melhor versão alternativa também fica em 24."
---

# Triagem: Certificados Verificáveis

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-11
>
> Reprovada: nota 24 de 35 (mínimo 25). O plano grátis do Certifier já valida e manda ao LinkedIn, e 0 de 20
> compradores simulados assinam: Disposição a pagar 2 de 5. A melhor versão alternativa também fica em 24.
>
> **Próximo passo:** decidir entre descartar, lapidar e triar de novo (a nota está a 1 ponto do corte), seguir mesmo
> assim ou seguir com a versão alternativa "mx-dc3-sirce".

## Resultado
**Reprovada: nota 24 de 35 (mínimo 25).** Falta 1 ponto, e ele está em Disposição a pagar (2 de 5): o que o produto
faz a mais que o plano grátis do Certifier (aviso de reciclagem, modelo da norma) ainda não tem prova de que alguém
paga. A checagem da Triagem passa inteira; reprova só a soma. Nenhuma das cinco versões alternativas chega a 25.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos: o Certifier tem 535 avaliações no G2 (nota 4,6) ([g2.com](https://www.g2.com/products/certifier/reviews), consulta em 2026-12-11) e o AutoCert tem 26 na Hotmart ([hotmart.com](https://hotmart.com/pt-br/marketplace/produtos/gerador-de-certificado-automatico/G83001439O)). As NRs obrigam o treinamento e a reciclagem a cada 2 anos (NR-35 e NR-10) ([engehall.com.br](https://engehall.com.br/validade-da-nr-35/), consulta em 2026-12-11), mas a obrigação é de treinar, não de usar uma ferramenta. Sem volume de busca público. | Volume de busca com fonte para "modelo de certificado NR 35" ou "formato DC-3", ou uma contagem de empresas de treinamento. |
| Disposição a pagar | 2 | Teste do substituto grátis: o plano grátis do Certifier dá página de validação, LinkedIn e 250 certificados por ano. O que o produto faz a mais (modelo da NR-01 e da DC-3, aviso de reciclagem com o link da turma) não tem prova: o Certifier já tem lembrete de vencimento nos planos pagos ([certifier.io](https://certifier.io/pricing)) e o modelo é conteúdo copiável. Há concorrentes que cobram e uma reclamação real (cerca de 12 avaliadores do G2 citam o limite grátis), mas o painel rápido deu 0 de 20 compras. Teto 2 pela política. | Um emissor de NR ou DC-3 que pré-compra, ou um concorrente que cobre pelo modelo de norma. |
| Aquisição barata | 4 | Termos de cauda longa com primeira página fraca: nas buscas sobre a DC-3 só aparecem blogs de quem vende curso (capacitaciondepersonal.com.mx, crehana.com, buk.mx) e não há ferramenta; nas buscas sobre NR, empresas de curso (engehall.com.br). Mais as comunidades de técnicos de SST e de empresas de treinamento. O loop é fraco: a página de validação chega a alunos e contratantes, não a outros emissores. Não é 5 porque só um termo foi medido. | Medir a primeira página de cinco termos no `/seo`. |
| Tamanho do MVP | 3 | Conta da `core-stack.md`: certificados e modelos como recurso (1,5) + turmas (1,5) + importar CSV (1,5) + gerar PDF (1,5) + página pública de validação (1,5) + regra de validade (1,5) + tarefa agendada do aviso (2,5) + e-mail (0,5) + reenvio por busca de e-mail (0,5) + link do LinkedIn (0,5) + modelo DC-3 (0,5) = 13,5 dias, nota 3. Organizações, cobrança e e-mail transacional já vêm no core. | Tirar o aviso de vencimento ou o LinkedIn do MVP leva a 10 dias (nota 4). |
| Encaixe no portfólio | 4 | Stack do core, pt-br, es e en, cobrança pela Stripe; sem app no ar, 4 é a nota máxima (política, seção 1). | Nada: já é o teto. |
| Potencial de receita | 4 | US$ 19 por mês × 12 = US$ 228 (R$ 1.302) ou US$ 149 (R$ 851) no plano anual, câmbio de R$ 5,71 de 2026-12-09 ([brapi.dev](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)). Fica em 4 porque o painel pôs "começa a ficar caro" na mediana de US$ 15, abaixo do preço, e não há expansão com evidência. | Plano por turma ou expansão paga com fonte. |
| Operação enxuta | 4 | Com 100 clientes pagantes: 2 a 3 horas por semana. Cobrança, emissão e aviso são automáticos; o que sobra é suporte de importação de CSV com erro, pedidos de correção de nome e de revogação, e a atualização dos modelos quando a norma muda. | Importação com validação clara e um modelo que o emissor edita sozinho. |
| **Total** | **24/35** | Corte 25, nenhum critério em 1: reprovada pela soma. | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 3 investiriam com condições, nenhum disse não; média 4,3 de 10 (`founder/board.md`).
- [x] Concorrente cobrando ou demanda de busca: o Certifier cobra de US$ 67 a US$ 89 por mês pelo plano com QR e lembrete (https://certifier.io/pricing, https://www.capterra.com/p/229702/Certifier/, consulta em 2026-12-11).
- [x] MVP cabe no core em até 3 semanas: 13,5 dias pela conta acima.
- [x] Área regulada: não se aplica (seção abaixo).

## Área regulada
Não se aplica pela lista da política (direito, saúde, finanças, apostas, dados sensíveis, menores): o produto guarda nome,
e-mail e dados do curso, que não são dado sensível. Duas cautelas para o MVP, não de bloqueio: o produto não pode
prometer que o certificado "atende à NR-01" ou "é aceito pela STPS", porque quem responde pelo conteúdo é o emissor e o
responsável técnico (a NR-01 exige conteúdo programático, carga horária, data, local, instrutores e assinatura do
responsável técnico: [gov.br](https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-01-atualizada-2025-i.pdf), consulta em 2026-12-11); e o
registro e a URL de validação precisam ficar no ar depois do fim do contrato, porque uma reclamação real descreve QR
que deixou de validar ([reclameaqui.com.br](https://www.reclameaqui.com.br/educaline-brasil/emissao-de-certificado-de-curso-com-qr-code-invalido-apos-validacao-inicial_32jJW2uMMq8n31fG/)). No México, o DC-3 só vale com
agente capacitador registrado na STPS, fonte de um fornecedor de curso, a confirmar ([capacitaciondepersonal.com.mx](https://capacitaciondepersonal.com.mx/dc3-online-validez-cursos-stps-2026/)).

## Conselho
Os três investiriam com condições (Offers 4, Monopoly 4, Product 5). Riscos de mais de um membro: os substitutos
grátis cobrem o núcleo; o aviso de vencimento depende de o emissor cadastrar datas e o link da turma; não há prova
de que o formato da NR ou da DC-3 seja aceito por quem fiscaliza. O Monopoly vê um modelo copiável em semanas. A
versão mais forte que o conselho vê é a ferramenta estreita do emissor de treinamento obrigatório, sem LinkedIn nem
pacote por evento. Detalhe em `founder/board.md`.

## Concorrentes
Certifier (grátis até 250 por ano; de US$ 67 a US$ 89 por mês com QR e lembrete), Sertifier, Certify'em e o app do Wix
(de US$ 6 a US$ 25 por mês), AutoCert na Hotmart (português, sem preço visível). No México não achei software de
DC-3 com preço. Correção ao rascunho: o Certifier traduz a carteira do aluno para 11 idiomas, inclusive português e
espanhol ([certifier.io](https://certifier.io/blog/latest-in-december-multilingual-wallet-and-rest-api-1-0-release)). Detalhe em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Certifier e Wix em inglês, AutoCert (Hotmart), certificado grátis do Hotmart Club | Wix Starter US$ 5,99 (R$ 34); Certifier Professional de US$ 67 a US$ 89 (R$ 383 a R$ 508) | NR-35 e NR-10 renovam a cada 2 anos, presenciais desde julho de 2026 (fonte de fornecedor) | engehall.com.br, consulta em 2026-12-11 |
| México | es | Nenhum software de DC-3 com preço; Buk (suíte de RH) e blogs de curso | Edutin cobra US$ 20 a US$ 60 por certificado dos próprios cursos; sem preço de ferramenta | LFT obriga a guardar o DC-3 e o SIRCE recebe a lista (fonte de fornecedor, multas com cifras conflitantes) | capacitaciondepersonal.com.mx, consulta em 2026-12-11 |
| EUA e outros | en | Certifier, Sertifier, Accredible, Credly, CertifyMe | US$ 25 a US$ 89 por mês | Mercado cheio | certifier.io/pricing, consulta em 2026-12-11 |

O Certifier não vende a emissão em espanhol com modelo DC-3, e não achei nenhum concorrente com o arquivo DC-4 do
SIRCE: isso abre o México, mas a ausência de ferramenta também pode ser ausência de demanda por ferramenta.

## Compradores simulados
**0 de 20 comprariam** (teto, não previsão). Motivos: hábito 12 (Canva ou a área de membros bastam), preço 6 (o
Certifier grátis já valida), confiança 2 (e se a ferramenta fechar, os QR codes morrem?). Objeções repetidas:
poucas turmas por ano não justificam mensalidade (4 compradores pedem cobrança por turma); falta integração com
Hotmart e Kiwify; ninguém viu o modelo de NR aceito por quem fiscaliza. Viraria um "não": teste grátis com turma
real, plano grátis ou muito barato para poucas turmas, garantia de que as páginas continuam no ar. Mediana de preço
no painel: "começa a ficar caro" US$ 15 e "caro demais" US$ 25 (`founder/panel-quick/results.md`). O painel inclina
a "sim", então 0 de 20 pesa.

## Riscos para as próximas etapas
Se alguém seguir mesmo assim, o `/market` e o `/monetize` provam primeiro: (1) pré-venda ou lista de espera paga com
empresas de treinamento reais, ao menos 3; (2) um emissor de NR ou DC-3 confirmando o modelo e o preço, com cobrança
por turma como alternativa à mensalidade; (3) que o emissor cadastra datas e o link da próxima turma; (4) a primeira
página de cinco termos de cauda longa; (5) o que o Certifier faz hoje em português e espanhol.
