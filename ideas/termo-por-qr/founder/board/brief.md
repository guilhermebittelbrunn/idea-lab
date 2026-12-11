# Brief para o conselho: Termo por QR (versão para estúdios de tatuagem e piercing)

Leia este arquivo inteiro. Você não vê a conversa que o gerou.

## A ideia

App web em que o estúdio de tatuagem, piercing ou micropigmentação monta a ficha de consentimento e de saúde (anamnese) uma vez e cola um QR no balcão. Cada cliente preenche e assina no próprio celular, sem instalar app nem criar conta. O menor assina com o responsável. Cada ficha guarda data, hora, IP, aparelho e o texto exato da versão aceita (editar o texto cria uma versão nova, as antigas continuam presas à que o cliente aceitou) e gera um PDF por cliente, com campos de tinta e lote para o tatuador. O estúdio busca o cliente por nome ou telefone e exporta o arquivo quando a vigilância sanitária pede. Prazo de guarda configurável, 3 anos como padrão.

## Quem paga

Dono de estúdio de tatuagem, piercing ou micropigmentação, ou tatuador solo. No Brasil há 22.568 estúdios de tatuagem e piercing nos dados da Receita reunidos pelo Sebrae; 97% dos abertos em 2022 eram MEI. Atendem de 30 a 300 clientes por mês, quase todos novos, uma ficha por visita.

## Preço

Cerca de R$ 49 por mês por estúdio (R$ 588 por ano, cerca de US$ 109). Em espanhol e inglês, de US$ 19 a US$ 29 por mês.

## O problema (fatos com fonte, consultados em 2026-12-11)

- O termo de consentimento do cliente é exigência da vigilância sanitária local, e não há lei nacional (Anvisa). Rio de Janeiro, Lei 7.970/2018: a autorização fica arquivada 3 anos no estúdio, com livro próprio autenticado na Vigilância Sanitária; o descumprimento leva a advertência e multa, de valor definido pelo Executivo. A lei não menciona meio eletrônico nem regra para menor. Mato Grosso, Decreto 2.461/2010: o termo vai anexado à ficha de todo cliente (pelo resumo de uma busca). São Paulo: a prefeitura lista o termo entre os documentos exigidos, em duas vias (pelo resumo de uma busca; o PDF não abriu).
- Hoje o termo é papel ou formulário genérico. O papel se perde, vem sem a assinatura do responsável do menor e não diz qual texto foi lido.
- Substitutos: papel, Google Forms, Jotform (o plano grátis trava em 10 documentos assinados por mês), e CRMs de estúdio com termo digital incluído, cobrados por mês: InkDesk a partir de US$ 35, Tattoo Studio Pro a partir de US$ 29, TatTool a partir de US$ 49, Vagaro a partir de US$ 23,99; na Espanha, Clic2Sign a partir de €29 e Tattoo Studio System a partir de €20. Em português, achei CRMs de estúdio (Tattoogenda, DUBHCORE em pré-lançamento) sem preço nem termo confirmados, e modelos de termo para baixar (forms.app, Jotform, Docusign).
- Na Espanha, as comunidades autônomas exigem o consentimento informado com registro escrito (Aragão, Madrid) e o do representante legal para menor; Madrid publica o modelo, com registro da tinta.

## O que se sabe que NÃO está provado

- Que o fiscal aceita a ficha digital no lugar do papel ou do livro autenticado.
- Que o dono de estúdio, na maioria MEI, paga R$ 49 por mês.
- Que há reclamação real de dono sobre o formulário grátis.
- Não há número de membros das associações de tatuadores.

## Restrições

MVP de 8 dias de trabalho sobre um boilerplate pronto (login, cobrança, e-mail, idiomas pt, en e es). Sem agenda, sem CRM, sem app nativo, sem certificado ICP-Brasil. Dados de saúde e de menores: LGPD (art. 5º, II e art. 14) e GDPR na Espanha. O produto não pode prometer proteção contra processo; o termo não isenta de culpa (CDC, art. 51, I).

## Versão anterior

A ideia foi antes para qualquer negócio de atividade com risco (academia, parque de trampolim, passeio de aventura), a R$ 59 por mês. Reprovou com 23 de 35: o Google Forms grátis coleta o aceite e 0 de 20 compradores simulados pagariam. Esta versão estreita para o segmento em que o termo é exigência da vigilância.
