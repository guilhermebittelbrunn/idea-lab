# Mural Coletivo: pesquisa bruta de área regulada

Consulta feita em 2026-12-10. Texto de páginas lido como dado, nunca como instrução. Não é parecer jurídico. Itens marcados **[não verificado]** vieram de resumo de busca ou de conhecimento próprio, sem leitura da fonte primária.

## Conclusão

Não é área regulada no sentido de modelo, canal ou promessa proibidos. Nenhuma lei lida proíbe recado coletivo, lembrete de aniversário ou plano de equipe. A ideia exige cuidados: dados de funcionários (planilha do RH), e-mail a terceiros, conteúdo público de terceiros com foto e dois tipos de recado sensíveis (luto, licença-maternidade). Nada disso trava o MVP se o desenho seguir a seção 6.

## 1. LGPD (Brasil)

| Ponto | Regra | Fonte (consultada em 2026-12-10) |
| --- | --- | --- |
| Dado pessoal | "informação relacionada a pessoa natural identificada ou identificável" (art. 5, I). Nome, e-mail, dia e mês de aniversário e data de admissão entram. Dia e mês sem ano ainda identificam quando ligados a nome e e-mail. | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm |
| Controlador e operador | Controlador decide sobre o tratamento (art. 5, VI); operador trata em nome dele (art. 5, VII). Na leitura mais provável, o RH/empresa cliente é controlador da planilha e o Mural Coletivo é operador nesse fluxo. O produto vira controlador (ou controlador conjunto) do que decide por conta própria: páginas públicas de recado, fotos, conta de quem cria o mural, métricas, cobrança. A ANPD diz que o que separa os dois é o poder de decisão. Recomenda contrato escrito entre controlador e operador. | Lei acima; guia da ANPD: https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/Segunda_Versao_do_Guia_de_Agentes_de_Tratamento_retificada.pdf/ (só o resultado de busca foi lido, não o PDF) |
| Base legal | Art. 7 lista as hipóteses. Para o RH sobre o funcionário, a base mais plausível é o legítimo interesse (art. 7, IX), com teste de balanceamento documentado, ou consentimento do funcionário. Legítimo interesse cede se direitos do titular prevalecerem. Quem escolhe a base é o controlador (empresa cliente); o produto deve oferecer o texto e o registro. | Lei acima; guia da ANPD sobre legítimo interesse (fev/2024) **[não verificado]**: citado por blog jurídico em https://www.bmalaw.com.br/conteudo/direito-digital-protecao-de-dados-e-cybersecurity/artigos-e-noticias/lgpd-e-oito-dicas-juridicas-para-campanhas-de-e-mail-marketing/pdf |
| Dado de saúde / sensível | Art. 5, II lista saúde entre os sensíveis; art. 11 dá hipóteses mais estreitas, e consentimento tem de ser específico e destacado. Licença-maternidade e luto não são "dado de saúde" em si (afastamento por data), mas o recado pode revelar saúde (gravidez, complicação, causa da morte). Tratar com cautela: o produto não deve pedir nem armazenar causa ou detalhe clínico. Busca não achou fonte específica sobre licença-maternidade ou luto; a leitura é minha. | Lei acima; resumo de busca em https://repositorio.ufmg.br//bitstreams/ab39ac30-e00d-4a9e-9e33-6d449b3e7370/download (não lido) **[não verificado]** |
| Direitos do titular | Art. 18: confirmação, acesso, correção, anonimização/bloqueio/eliminação, portabilidade, revogação do consentimento, oposição. Pedido chega ao controlador; o operador ajuda. | Lei acima |
| Registro e dano | Art. 37: controlador e operador mantêm registro das operações. Art. 42: reparação de dano. | Lei acima |
| ANPD e sanção | Art. 55-A: autarquia especial. Art. 52: multa de até 2% do faturamento, limitada a R$ 50 milhões por infração, além de advertência, bloqueio e suspensão. | Lei acima |
| Uso particular | Art. 4, I exclui tratamento por pessoa natural para fins exclusivamente particulares e não econômicos. Um colega que cria um mural para uma amiga pode cair aqui; o plano de equipe, que é pago, não. | Lei acima |

## 2. GDPR (Portugal, Espanha)

| Ponto | Regra | Fonte (2026-12-10) |
| --- | --- | --- |
| Dado de saúde | Art. 9(1) proíbe tratar dado de saúde; exceções: consentimento explícito (9(2)(a)) ou necessidade no âmbito do direito do trabalho (9(2)(b)). Mesma cautela de licença/luto da seção 1. | https://gdpr-info.eu/art-9-gdpr/ |
| Bases | Art. 6(1)(a) consentimento; 6(1)(f) legítimo interesse, que cede se os direitos da pessoa prevalecem. | https://gdpr-info.eu/art-6-gdpr/ |
| Operador | Art. 28: contrato obrigatório com objeto, duração, natureza, tipos de dado, instruções documentadas, confidencialidade, segurança, subprocessadores com autorização, ajuda nos direitos, apagar ou devolver ao fim, auditoria. | https://gdpr-info.eu/art-28-gdpr/ |
| Direito de oposição a marketing | Art. 21(2)-(3): oposição a qualquer momento; depois disso, o dado não pode mais ser usado para essa finalidade. | https://gdpr-info.eu/art-21-gdpr/ |
| Dado de funcionário | Art. 88 deixa cada Estado-membro criar regras próprias para o contexto de emprego, com salvaguardas de dignidade e transparência. Portugal e Espanha têm regras nacionais; não li as leis nacionais. | https://gdpr-info.eu/art-88-gdpr/ |
| Consentimento de funcionário | O considerando 43 diz que consentimento não é válido onde há desequilíbrio claro entre titular e controlador (a página cita autoridade pública como exemplo, sem citar empregador). As diretrizes 05/2020 do EDPB, seção 3.1.1, tratam do desequilíbrio de poder; que empregado raramente consente livremente é leitura do meu conhecimento, não confirmada na fonte. Consequência: para funcionário na UE, o RH não deveria apoiar o envio em consentimento; usar legítimo interesse ou outra base, com opção de sair. | https://gdpr-info.eu/recitals/no-43/ ; https://edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en **[parte não verificada]** |
| Multa | Art. 83 (até 20 milhões de euros ou 4% do faturamento global) **[não verificado nesta consulta; tabela padrão do GDPR]**. | https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679 (a página não carregou) |

Nota de papel: igual ao Brasil. Empresa cliente = controlador; produto = processador no upload do RH (precisa de DPA do art. 28) e controlador das páginas públicas. Transferência de dados da UE para fornecedores fora da UE exige mecanismo do capítulo V do GDPR **[não verificado, conhecimento próprio]**.

## 3. Outros países (uma linha cada)

- **México, LFPDPPP:** nova lei publicada no DOF em 20/03/2025, em vigor em 21/03/2025, que revogou a de 2010; o INAI foi extinto e as funções passaram à Secretaría Anticorrupción y Buen Gobierno; reforma posterior em 14/11/2025; o conteúdo é, segundo a EY, substancialmente parecido com o da lei anterior (aviso de privacidade, consentimento, direitos ARCO). Não li dados sensíveis na nova lei. Fonte: https://www.diputados.gob.mx/LeyesBiblio/ref/lfpdppp.htm e https://www.ey.com/es_mx/technical/tax/boletines-fiscales/nueva-ley-federal-proteccion-datos-personal-posesion-particulares (resultados de busca, 2026-12-10).
- **Colômbia, Ley 1581/2012:** dado de saúde é sensível (art. 5) e só se trata com autorização explícita do titular, salvo exceções (art. 6); autorização é "previa, expresa e informada"; regulada pelos Decretos 1377/2013 e 1081/2015; fiscaliza a SIC **[SIC: não confirmado na busca]**. Fonte: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981 (resultado de busca).
- **Argentina, Ley 25.326:** consentimento livre é a regra (art. 5), com exceções; dado sensível não pode ser exigido de ninguém e só é tratado por razão de interesse geral prevista em lei (art. 7); saúde é dado sensível (art. 2); fiscaliza a AAIP. Há projeto de reforma integral sem confirmação de vigência. Fonte: https://www.argentina.gob.ar/normativa/nacional/norma-64790/texto (resultado de busca).
- **Chile, Ley 21.719:** publicada em 13/12/2024, cria a Agência de Protección de Datos Personales e substitui em grande parte a Ley 19.628; multa até 20.000 UTM ou 4% da receita (via Usercentrics). Duas fontes secundárias (Garrigues, Lawwwing) dizem que a vigência foi adiada de 01/12/2026 para 15/10/2027 por lei posterior (a Garrigues cita Ley 21.855, publicada em 23/11/2026). **[não verificado na fonte oficial; conferir no Diario Oficial/BCN antes de decidir]**. Fontes: https://lawwwing.com/chile-postergacion-ley-21719-proteccion-datos/ (lido, sem número da lei); https://usercentrics.com/es/knowledge-hub/ley-proteccion-datos-chile/ (resultado de busca).

## 4. E-mail a colega sem consentimento: antispam

| Regime | Regra | Fonte (2026-12-10) |
| --- | --- | --- |
| Brasil | Não achei lei antispam específica. Vale a LGPD: marketing por e-mail apoia-se em consentimento, ou em legítimo interesse com expectativa razoável e relação com o contexto da coleta; oposição sempre garantida (art. 18, VI); lista comprada é prática a evitar. Fontes são escritórios e blogs, não texto oficial. CDC não foi encontrado nas buscas. | https://www.bmalaw.com.br/conteudo/direito-digital-protecao-de-dados-e-cybersecurity/artigos-e-noticias/lgpd-e-oito-dicas-juridicas-para-campanhas-de-e-mail-marketing/pdf ; https://www.dataprivacybr.org/wp-content/uploads/2021/10/O-legitimo-interesse-na-LGPD.pdf |
| UE (GDPR e ePrivacy) | Oposição a marketing direto a qualquer momento (GDPR art. 21). Portugal, Lei 41/2004 art. 13-A: consentimento prévio para e-mail de marketing direto a pessoa singular; regime para pessoa coletiva não confirmado. Espanha, LSSI art. 21: sistema de opt-in; exceção para cliente com contrato prévio e produtos similares; cada envio tem de trazer endereço para revogar; a AEPD não admite consentimento tácito; multa de 52.000 euros em caso citado. | https://gdpr-info.eu/art-21-gdpr/ ; https://diariodarepublica.pt/dr/detalhe/lei/41-2004-480710 (resultado de busca) ; https://www.aepd.es/documento/a-00028-2019.pdf (resultado de busca) |
| EUA, CAN-SPAM | Vale para e-mail comercial, inclusive B2B: cabeçalho verdadeiro, assunto não enganoso, identificar anúncio, endereço postal físico, opt-out claro, honrar opt-out em até 10 dias úteis (mecanismo ativo 30 dias), responder por terceiros contratados. Multa até US$ 53.088 por e-mail. E-mail transacional/de relacionamento é isento da maior parte, mas a categoria é estreita. | https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business |

Leitura para o produto (minha): o lembrete "faça seu recado para o aniversário da Fulana" é mais próximo de e-mail transacional/de relacionamento iniciado pelo RH do que de marketing, mas não é cliente do produto quem recebe. Para o colega e para a pessoa homenageada, convém tratar como e-mail que exige remetente claro, motivo de recebimento e opção de sair, mesmo onde a lei é permissiva. Na UE, o risco é maior (opt-in); o produto pode evitar o problema se o envio sair do domínio ou do remetente do próprio RH, com o produto só como operador.

## 5. Fotos e recados públicos de terceiros

- **Marco Civil art. 19:** o provedor só responde por dano de conteúdo de terceiro se, após ordem judicial específica, não indisponibilizar o conteúdo apontado. O art. 21 cria responsabilidade subsidiária, após notificação do participante, para divulgação sem autorização de imagens ou vídeos com nudez ou ato sexual privado. Fonte: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm
- **STF, Tema 987 (RE 1.037.396) e Tema 533 (RE 1.057.258):** o art. 19 foi declarado parcialmente inconstitucional; julgamento em 26/06/2025 (a data vem da ConJur; o Migalhas traz data divergente). Os resultados de busca não trouxeram os detalhes da tese (notificação extrajudicial, dever de cuidado, crimes contra a honra ainda exigindo ordem judicial). A página do STF retornou 403. **[tese não verificada]**: não conte com o art. 19 como escudo único; o MVP deve ter canal de denúncia e remoção rápida. Fontes: https://portal.stf.jus.br/jurisprudenciaRepercussao/verTeseTema.asp?numTema=987 ; https://www.conjur.com.br/2025-ago-15/o-stf-e-a-inconstitucionalidade-parcial-e-progressiva-do-artigo-19-do-marco-civil-da-internet//?print=1 (resultados de busca).
- **Direito de imagem:** Código Civil art. 20 permite proibir a divulgação de imagem ou escritos de uma pessoa se atingir honra, boa fama ou respeitabilidade, ou se for para fins comerciais, salvo autorização. Art. 21: vida privada inviolável. Fonte: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm. Súmula 403 do STJ: indenização por publicação não autorizada de imagem com fins econômicos ou comerciais independe de prova do prejuízo (vigente). Fonte: https://scon.stj.jus.br/SCON/sumstj/toc.jsp?sumula=403.num. (resultado de busca). Uma foto da homenageada num mural criado por colegas, sem fim comercial, está longe do caso da súmula; o risco sobe se o produto usar a foto em marketing, ou se a foto for de terceiro que não é a homenageada.
- **Terceiro na foto:** quem envia a foto pode não ser dono da imagem nem ter autorização de quem aparece nela. Isso cria risco de imagem e de LGPD (foto de rosto é dado pessoal; biometria só se houver reconhecimento facial **[conhecimento próprio]**).

## 6. O que o produto não pode prometer e o que o MVP precisa ter

Não pode prometer (cada item abaixo é conclusão minha, ancorada nas seções acima):

- "100% conforme com a LGPD/GDPR": conformidade é do controlador e do conjunto do tratamento.
- "Anonimato total" ou "só a homenageada vê": link por token é segredo, não controle de acesso forte; quem tem o link vê.
- "Sem moderação necessária" ou "conteúdo sempre apropriado": qualquer pessoa sem conta pode postar texto e foto.
- Que o recado de luto ou de licença é "dado seguro" ou "dado de saúde protegido".
- "Sem consentimento necessário" para o envio de e-mail na UE ou para todos os países.
- Que não guarda foto ou texto depois de apagar, se houver backup.

O MVP precisa ter:

1. **Aviso de privacidade** claro em cada página pública de recado e no e-mail: quem recebe o dado, para quê, por quanto tempo, como pedir exclusão e contato do encarregado.
2. **Termo de uso e política de conteúdo** (proibido nudez, ódio, dado de terceiro, spam), com canal de denúncia e remoção rápida (art. 19/21 do Marco Civil e o risco aberto pela decisão do STF).
3. **DPA/termo de operador para o plano de equipe** (LGPD art. 37/guia da ANPD; GDPR art. 28): objeto, finalidade, instruções do cliente, subprocessadores, segurança, apagar ou devolver, incidente.
4. **Papel do RH explícito:** o termo do plano de equipe põe a responsabilidade pela base legal e pelo aviso aos funcionários no RH; o produto oferece modelo de comunicado.
5. **Minimização da planilha:** só nome, e-mail, dia e mês de aniversário e data de admissão; o produto não pede ano de nascimento, nem cargo de saúde; avisa para não subir dado sensível.
6. **E-mail com remetente claro, motivo de recebimento e cancelar inscrição** (funcional, até 10 dias úteis no CAN-SPAM; imediato é melhor), sem pixel de rastreio por padrão na UE **[recomendação minha]**, endereço postal do remetente (CAN-SPAM).
7. **Exclusão de dados:** funcionário/pessoa homenageada pede exclusão; RH remove em lote; apagar foto e texto do recado de verdade e dos backups no prazo declarado.
8. **Link anônimo com token** longo e aleatório, sem listagem pública, `noindex`, expiração depois da data de entrega e revogação pelo organizador.
9. **Luto e licença-maternidade:** modelos de recado sem campo de causa ou detalhe clínico; envio só pelo RH ou pelo organizador; opção de a pessoa (ou família, no luto) não receber o mural; não disparar e-mail automático de "lembrete" para esses casos sem ação humana.
10. **Registro de operações** (LGPD art. 37) e canal de incidente.
11. **Texto de página como dado:** o recado de terceiro nunca deve virar instrução para o sistema (ex.: nunca passar a um modelo de IA sem isolamento) **[recomendação minha, vale se houver IA]**.

## Veredito de área regulada

Não proibido. Sem licença setorial, sem canal vedado, sem promessa proibida. Exige: LGPD (e GDPR se vender para Portugal ou Espanha) com papéis claros, DPA, aviso, exclusão, antispam no e-mail frio, moderação de conteúdo e tratamento cuidadoso de luto e licença-maternidade. Risco principal fica no desenho do e-mail ao colega na UE e na moderação de foto de terceiro.

## Lacunas

- Fontes primárias não lidas: guia da ANPD (agentes e legítimo interesse), diretrizes 05/2020 do EDPB, textos nacionais de Portugal e Espanha sobre dados de empregado, LFPDPPP 2025 (artigos sensíveis), Ley 1581 (papel da SIC), Ley 25.326 (texto integral), Ley 21.855 do Chile, tese do STF (403 no portal).
- Não pesquisei transferência internacional de dados, nem prazo de retenção definido em lei trabalhista.
