---
etapa: refine
data: 2026-12-11
resumo: A melhor versão da lapidação, ficha de consentimento para estúdio de tatuagem e piercing (obrigação da vigilância sanitária), foi de 23 para 26 de 35 na estimativa. Uma rodada bastou; a triagem inteira roda de novo sobre ela.
---

# Lapidação: Termo por QR

> **Etapa:** Triagem (`/triage`, lapidação) · 2026-12-11
>
> A melhor versão da lapidação, ficha de consentimento para estúdio de tatuagem e piercing (obrigação da vigilância sanitária), foi de 23 para 26 de 35 na estimativa. Uma rodada bastou; a triagem inteira roda de novo sobre ela.
>
> **Próximo passo:** a triagem inteira roda de novo sobre a versão escolhida.

## Ponto de partida

A triagem de 2026-12-10 deu 23 de 35 (corte 25), com o gate A passando. Critérios abaixo de 4:

| Critério | Nota | O que faria subir |
| --- | --- | --- |
| Disposição a pagar | 2 | Uma fonte de fora do painel mostrando dono pagando pelo que o formulário grátis não faz, ou um custo medido de não ter o registro (multa, processo) |
| Demanda | 3 | Obrigação legal que force o termo, ou volume de busca com fonte |
| Aquisição barata | 3 | Um canal com número de membros ou uma primeira página de busca sem produto |
| Tamanho do MVP | 3 | Tirar do fluxo principal o que custou dias (o aviso de vencimento, que exige tarefa agendada) |

A causa central, segundo a lição, é que o termo grátis do Google Forms coleta o aceite e o painel não via o que ganhava pagando. A pergunta da lapidação foi: existe um segmento em que o registro deixa de ser opcional?

## Rodadas

Uma rodada. A versão A passou do corte, e pelo item 4 da seção 13 da política a lapidação para aí. Notas na ordem do scorecard: Demanda, Disposição, Aquisição, MVP, Encaixe, Receita, Operação.

| Rodada | Versão | O que muda | Nota estimada | O que subiu e a fonte |
| --- | --- | --- | --- | --- |
| 1 | original | a ideia como estava (3, 2, 3, 3, 4, 4, 4) | 23 | |
| 1 | `tatuagem-ficha-sanitaria` | quem paga (estúdio de tatuagem, piercing e micropigmentação) + o que soma (ficha de consentimento e anamnese com arquivo de 3 anos exportável para a fiscalização) + MVP menor (sem aviso de vencimento) | 26 (4, 3, 3, 4, 4, 4, 4) | Demanda, Disposição e MVP, abaixo |
| 1 | `tatuagem-espanha` | onde vende (Espanha, em espanhol) + quem paga + o que soma | 24 (4, 3, 2, 4, 4, 4, 3) | Demanda e Disposição como na A; Aquisição e Operação caem |
| 1 | `tatuagem-por-tatuador` | quem paga + como cobra (R$ 29 por tatuador em vez de R$ 49 por estúdio) | 25 (4, 3, 3, 4, 4, 3, 4) | Receita cai: R$ 348 por ano, cerca de US$ 64 |

### `tatuagem-ficha-sanitaria`

- **Demanda 3 → 4:** o termo de consentimento do cliente é exigência de vigilância sanitária local no segmento. A Lei 7.970/2018 do Rio de Janeiro manda arquivar a autorização por 3 anos no estúdio (art. 2º, parágrafo único) e manter livro de registro autenticado (art. 3º), com advertência e multa para quem descumpre (art. 4º) ([texto da lei](https://www.contabeis.com.br/legislacao/4851648/lei-rj-7970-2018/), lido em 2026-12-11, cópia de terceiro). O Decreto 2.461/2010 do Mato Grosso manda anexar o termo à ficha de todo cliente atendido ([SES-MT](https://www.saude.mt.gov.br/storage/old/files/2461-[3338-120521-SES-MT].pdf), pelo resumo da busca de 2026-12-11; não li o PDF). A Prefeitura de São Paulo lista o termo entre os documentos exigidos, em duas vias ([orientação da vigilância](https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/saude/vigilancia_em_saude/vigilancia_sanitaria/Tatuadores_perguntas-respostas.pdf), pelo resumo da busca; o PDF passa de 10 MB e não abriu). O Brasil tem 22.568 estúdios de tatuagem e piercing nos dados da Receita reunidos pelo Sebrae ([Agência Sebrae](https://agenciasebrae.com.br/dados/microempreendedores-individuais-representam-97-dos-estudios-de-tatuagem-e-piercing-abertos-em-2022/), 2026-12-11). Não sobe a 5 porque a regra muda de estado para município (a Anvisa diz que não há lei nacional, [Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/servicosdesaude/saloes-tatuagens-creches/tatuagem-e-piercing)) e não há volume de busca.
- **Disposição 2 → 3:** neste segmento há produto pago com termo digital incluído: InkDesk a partir de US$ 35 por mês, Tattoo Studio Pro a partir de US$ 29, TatTool a partir de US$ 49, Vagaro a partir de US$ 23,99 ([Capterra InkDesk](https://www.capterra.com/p/10039007/InkDesk/), [Vagaro](https://www.vagaro.com/learn/best-tattoo-studio-software), [GetApp TatTool](https://www.getapp.com/all-software/a/tattool/), preços de listagem de terceiros, consultados em 2026-12-11). Pelo teste do substituto grátis, o que a versão faz a mais que o Google Forms é o arquivo por cliente que fica pesquisável e exportável por 3 anos, a versão do texto e o responsável do menor num registro só. Não sobe além de 3: não achei reclamação de dono sobre o formulário grátis, e o que a lei do Rio descreve é um livro de papel autenticado, sem menção a meio eletrônico, o que pode limitar o valor do registro digital.
- **Tamanho do MVP 3 → 4:** a ficha é por visita, sem validade anual, então sai o aviso de vencimento e a tarefa agendada. Conta da `core-stack.md`: editor da ficha com versão (2) + página pública de assinatura com anamnese (1,5) + fluxo do menor com responsável (1) + PDF (1,5) + busca e arquivo por cliente com exportação (1,5) + campos de tinta e lote (0,5) = 8 dias, nota 4.
- **Receita 4:** R$ 49 por mês, R$ 588 no ano, cerca de US$ 109 (câmbio aproximado de R$ 5,4, a conferir no `/monetize`). Vale a nota 4 (até US$ 200). O risco é o estúdio MEI achar o preço alto: 97% dos estúdios abertos em 2022 eram MEI.
- **Aquisição 3 (sem mudança):** as associações existem (Tattoo do Bem e a Associação dos Tatuadores e Perfuradores do Brasil), mas sem número de membros achado ([ABC do ABC](https://www.abcdoabc.com.br/anestesia-tatuagem-proibicao-debate/), 2026-12-11). A busca "termo de consentimento tatuagem" devolve modelos de forms.app, Jotform e Docusign, páginas fortes e sem produto do nicho; por isso não sobe.

### `tatuagem-espanha`

A regra é por comunidade autônoma: a ordem de Aragão exige o consentimento informado com registro escrito no estabelecimento e o do representante legal para menor ([Aragón](https://www.aragon.es/documents/20127/674325/Orden%2012012005%20requisitos%20minimos.pdf/081cb4de-ed8e-f365-0efe-3aa78398a755)), e Madrid publica o modelo, que também pede registro de tinta ([Comunidad de Madrid](https://www.comunidad.madrid/sites/default/files/doc/sanidad/samb/consentimiento_informado_tatuajes_2024.pdf)). Há produto pago de gestão com termo: Clic2Sign a partir de €29, Tattoo Studio System a partir de €20 ([Capterra](https://www.capterra.com/p/10042434/Clic2Sign/), [Capterra ES](https://www.capterra.es/software/1013641/tattoo-studio-system), 2026-12-11). Aquisição cai a 2 (nenhum canal nomeado achado) e Operação a 3 (cada comunidade tem o seu modelo, e a ficha tem de seguir o do local).

### `tatuagem-por-tatuador`

Mesma ficha, com cobrança por tatuador (R$ 29) em vez de por estúdio, que é como o Tattoo Studio Pro escala (de US$ 29 a US$ 239 conforme o tamanho da equipe, [Capterra](https://www.capterra.com/p/186802/TattooPro/)). Receita cai a 3 porque o estúdio solo, que é a maioria, paga R$ 348 por ano.

## Versão escolhida

`tatuagem-ficha-sanitaria`: o mesmo produto, vendido para o estúdio de tatuagem, piercing e micropigmentação, onde o termo de consentimento é exigência da vigilância sanitária e não só uma cautela. A ficha vira o centro (consentimento, anamnese, tinta e lote, cuidados pós), com o arquivo de 3 anos exportável para a fiscalização, e sai o que só servia à academia e ao parque (renovação anual, vários filhos num só envio como destaque). Sobe a nota estimada de 23 para 26. As três versões repousam em duas premissas que a triagem inteira precisa conferir: que o consentimento digital serve ao fiscal (a lei do Rio fala em livro de papel) e que o dono de estúdio, que é MEI, paga R$ 49.
