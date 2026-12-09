# Regulação: Leitor de Cláusulas

Data da consulta: 2026-12-08. Área: direito (consumidor lê contrato e recebe relatório de IA com cláusulas de risco). Este documento é pesquisa, não parecer jurídico. Antes do lançamento, um advogado regulatório (de preferência com atuação em OAB e LGPD) precisa validar a redação do aviso e o enquadramento.

## Resumo do veredito

- **Permitido, com risco médio e enquadramento estreito:** ferramenta que lê o contrato do próprio usuário, destaca cláusulas com base em regra pública (CDC art. 51), explica em linguagem simples e deixa a decisão com a pessoa.
- **Proibido ou de alto risco:** apresentar o relatório como parecer jurídico, "assessoria", "estratégia", "o que fazer" no caso concreto, substituir advogado, captar clientes para advogados ou intermediar contratação.
- Não achei, nas fontes consultadas, norma ou decisão que trate de forma específica um leitor de contratos para consumidor. A conclusão acima é inferência a partir do Estatuto, da posição pública da OAB e dos casos abaixo. Isso é lacuna, não permissão.

## (a) Estatuto da Advocacia, OAB e Código de Ética

### O que é privativo

- Lei 8.906/94, art. 1º, II: "as atividades de consultoria, assessoria e direção jurídicas" são privativas de advogado. O art. 1º, I, reserva a postulação ao Judiciário e aos juizados especiais. Fonte: [Planalto, Lei 8.906/94](https://planalto.gov.br/ccivil_03/leis/l8906.htm).
- Art. 3º: o exercício da advocacia e a denominação de "advogado" são privativos dos inscritos na OAB (mesma fonte).
- Art. 5º, § 4º: consultoria e assessoria jurídicas podem ser verbais ou escritas, sem mandato ou contrato de honorários. Ou seja, o fato de não haver contrato com o usuário não descaracteriza a consultoria (mesma fonte).
- Art. 16: sociedade de advogados não pode ter forma empresarial nem fazer atividade estranha à advocacia; o produto, sendo empresa de software, não pode se apresentar como escritório (mesma fonte).
- Art. 34, IV: é infração disciplinar "angariar ou captar causas, com ou sem a intervenção de terceiros". Atinge advogados que se associem à captação, o que pesa para qualquer parceria futura (mesma fonte).

A lei não define "consultoria jurídica" para o caso de software. Doutrina descrita em [jus.com.br](https://jus.com.br/artigos/8369/privatividade-das-atividades-de-consultoria-assessoria-e-direcao-juridicas) trata consultoria como responder dúvidas e indicar caminhos jurídicos. O ponto de risco do produto está aí: "cláusula X é abusiva, faça Y" aproxima-se disso; "esta cláusula tem as características de que o art. 51 do CDC trata; pergunte isto à outra parte" é informação.

### Posição da OAB sobre IA

- **Recomendação n. 001/2024 do Conselho Federal (aprovada em 11/11/2024):** orienta o uso de IA generativa por advogados (legislação aplicável, confidencialidade e privacidade, prática ética, comunicação com o cliente). É recomendação para advogados, não norma sobre empresas de tecnologia. Fontes: [OAB, notícia 62704](https://www.oab.org.br/noticia/62704/oab-aprova-recomendacoes-para-uso-deia-na-pratica-juridica) e [versão final](https://www.oab.org.br/util/print/62711?print=Noticia).
- **Conselho Federal, sessão de 17/08/2026:** o plenário aprovou, por unanimidade, ajuizar medidas contra empresas de IA que pratiquem atos exclusivos da advocacia, incluindo as que intermediam cliente e advogado. A nota diz que "a análise de casos, a definição da estratégia jurídica e a contratação pelo cliente são atividades da advocacia" e que a IA pode ser auxiliar da advocacia, "mas não podemos admitir que ela seja substituta do profissional". A notícia não trata de ferramenta de informação para consumidor. Fonte: [OAB, notícia 64465](https://www.oab.org.br/noticia/64465/oab-defende-advocacia-contra-empresas-de-ia-que-praticarem-atos-exclusivos-da-classe).
- **Ação da OAB SP contra a Enter (2026):** ação civil pública sobre IA que lê autos e define estratégia processual para departamentos jurídicos, com pedido de indenização. Fonte: [OAB SP](https://www.oabsp.org.br/jornaldaadvocacia/26-10-07-1742-oab-sp-aciona-justica-contra-empresa-de-ia-para-estabelecer-limites-a-automacao-e-proteger-atividades-privativas-da-advocacia). Não li o inteiro teor.
- **OAB RJ e "Resolve Juizado":** a seccional pediu ao STJ a suspensão de decisão que mantinha plataforma de IA que redige petições iniciais, alegando exercício ilegal da advocacia. Fonte: [Migalhas](https://www.migalhas.com.br/quentes/430984/oab-rj-vai-ao-stj-contra-site-que-vende-peticoes-feitas-por-ia). O resultado final não foi verificado.
- **OAB RJ, Resolução 616/2026:** segundo a imprensa, libera IA para advogados e restringe legaltechs que intermediam contratação de advogados; a própria fonte indica efeitos pendentes. Fonte: [Startups.com.br](https://startups.com.br/negocios/legaltech/oab-rj-libera-ia-para-advogados-mas-fecha-o-cerco-a-legaltechs/). Não confirmado.
- **Não encontrei** notificação, processo ou parecer da OAB dirigido especificamente a ferramenta de análise de contrato para consumidor. Os casos achados envolvem peça processual, estratégia de caso e intermediação de advogados. O padrão do alvo é: produto que age como o advogado no caso concreto ou que capta clientela.

### Referência fora do Brasil: DoNotPay (EUA)

A FTC acusou a DoNotPay de anunciar um "robot lawyer" sem testar o produto contra a qualidade de advogado humano e sem contratar advogados. A ordem final (janeiro de 2025) exige pagamento de US$ 193 mil, aviso aos assinantes de 2021 a 2023 e proíbe afirmar que o produto equivale a um advogado sem prova. A empresa não admitiu nem negou. Fontes: [FTC, decisão e ordem](https://ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_decision_and_order_0.pdf) e [ABA Journal](https://www.abajournal.com/news/article/robot-lawyer-website-donotpay-settles-ftc-claims-it-couldnt-deliver-on-promises). A lição aplicável ao Brasil é de publicidade enganosa: o risco veio da promessa, não de ler documento.

### Publicidade

- O Provimento 205/2021 do Conselho Federal rege a publicidade da advocacia. Exige caráter informativo, discrição e sobriedade e veda captação de clientela (art. 2º, VIII, e art. 3º). Fonte: [OAB, Provimento 205/2021](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021) e [OAB SP](https://www.oabsp.org.br/noticia/21-07-16-1620-aprovado-novo-provimento-sobre-publicidade-na-advocacia).
- Ele vale para advogados e sociedades. Não vale diretamente para uma empresa de software, mas a empresa responde pela exposição indevida: dizer "substitui advogado", "seu advogado de bolso" ou usar o termo "advogado/jurídico" como se fosse prestadora do serviço convida a acusação de exercício ilegal (art. 3º do Estatuto) e de publicidade enganosa (CDC). Essa leitura é inferência.
- Conteúdo educativo (artigos de SEO sobre cláusulas) é prática comum e, para advogados, admitida quando não induz à contratação (fonte: [Migalhas](https://www.migalhas.com.br/coluna/Migalhas-do-processo-disciplinar-no-sistema-oab/377518/a-proibicao-do-fishing-no-marketing-de-conteudos-juridicos)).

## (b) LGPD (Lei 13.709/2018)

Fonte de todos os artigos abaixo: [Planalto, Lei 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

- **Dados pessoais no contrato.** CPF, endereço, valores, dados de partes e de terceiros (fiador, locador, empregador) são dado pessoal (art. 5º, I). Enviar, armazenar e mandar a um modelo é "tratamento" (art. 5º, X). O produto é controlador do que o usuário envia; o provedor do modelo e a nuvem são operadores ou suboperadores.
- **Base legal.** Para o usuário que contrata a análise, o art. 7º, V (execução de contrato a pedido do titular) cobre o tratamento do próprio documento dele. O documento contém dados de terceiros que não contrataram nada; para esses, a base provável é o legítimo interesse (art. 7º, IX), com teste de proporcionalidade e registro (art. 37), ou o consentimento do usuário não supre o do terceiro. Isso exige parecer do encarregado/advogado.
- **Dado sensível.** Contrato de trabalho, plano de saúde ou seguro pode trazer dado de saúde, filiação sindical ou outro dado do art. 5º, II. O art. 11 exige hipótese própria, como consentimento "específico e destacado". Recomendação: coletar consentimento específico quando o upload puder trazer esse tipo de dado, e orientar o usuário a tarjar o que não for necessário.
- **Transferência internacional.** Se o modelo de IA ou a nuvem estiverem fora do Brasil, vale o art. 33: país adequado (I), garantias como cláusulas-padrão (II) ou consentimento específico e em destaque (VIII). A Resolução CD/ANPD nº 19/2024 aprovou o regulamento e as cláusulas-padrão contratuais, com prazo de 12 meses (cerca de 23/08/2025) para incorporá-las. Fontes: [ANPD](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados/international-affairs), [Mayer Brown](https://www.mayerbrown.com/en/insights/publications/2024/08/new-anpd-regulation-international-data-transfers) (fonte secundária). Não verifiquei se a ANPD reconheceu cláusulas equivalentes de algum provedor; isso precisa ser checado contra o contrato do provedor escolhido.
- **Retenção e exclusão.** Dados são eliminados ao fim do tratamento (arts. 15 e 16). O titular pode pedir eliminação de dados tratados com consentimento, acesso e revogação (art. 18). Sem finalidade de retenção, o contrato do usuário deve ser apagado logo depois da entrega do relatório, ou em prazo curto e declarado.
- **Segurança e responsabilidade.** Art. 46 (medidas de segurança) e art. 42 (reparação de dano) se aplicam. Um vazamento de contratos tem alto impacto pelo volume de dado pessoal.
- **Treino de modelo.** Não usar os documentos para treinar modelo próprio ou de terceiro; exigir do provedor retenção zero ou contratual equivalente. É recomendação deste dossiê, não exigência literal da lei (finalidade e necessidade, art. 6º).

## (c) CDC e responsabilidade pelo erro

Fonte: [Planalto, Lei 8.078/90](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm).

- **Base de leitura.** O art. 51 lista cláusulas nulas de pleno direito, entre elas as que exoneram ou atenuam responsabilidade do fornecedor (I), transferem responsabilidade a terceiros (III), estabelecem obrigações iníquas ou abusivas (IV) e as que estejam em desacordo com o sistema de proteção do consumidor (XV). O § 1º presume exagerada a vantagem que restringe direito fundamental do contrato ou é excessivamente onerosa. O CDC se aplica a contrato de consumo; locação residencial, contrato de trabalho e PJ não são relação de consumo em regra (leis próprias), então o produto precisa dizer qual base usa em cada tipo e não afirmar "abusiva" fora do CDC. Esse ponto de enquadramento não foi pesquisado a fundo e merece validação.
- **Responsabilidade do produto.** O art. 14 faz o fornecedor de serviço responder, independentemente de culpa, por defeito do serviço e por "informações insuficientes ou inadequadas sobre sua fruição e riscos". O § 1º considera defeituoso o serviço que não dá a segurança que se espera, levando em conta o modo de fornecimento e o resultado e os riscos razoavelmente esperados. O art. 6º, III, exige informação clara sobre riscos. A usuária que deixa de negociar uma cláusula ou assina algo por confiar no relatório pode pedir reparação.
- **O aviso ajuda, mas não exonera.** O art. 51, I, torna nula cláusula que exonere a responsabilidade do fornecedor. Logo, "não nos responsabilizamos" nos termos de uso é frágil. O aviso serve para delimitar a expectativa razoável (art. 14, § 1º), não para eliminar o dever de reparar.
- **Erro típico:** falso negativo (cláusula grave sem alerta) e relatório "tranquilizador". O texto não pode transmitir "contrato seguro".

## Conclusão operacional

### O que o produto não pode prometer

- Que "substitui advogado", é "advogado em IA" ou dá "parecer jurídico", "consultoria jurídica" ou "assessoria".
- Que o contrato "está seguro", "sem riscos" ou "pode assinar".
- Que a cláusula "é nula/ilegal" como fato; só que "tem as características que o art. 51 do CDC trata como abusivas" ou "merece atenção".
- Estratégia de caso, o que fazer em litígio, redação de contraproposta ou notificação (isso já está fora do MVP, e deve continuar).
- Encaminhar a advogado, indicar escritório ou receber comissão por indicação: toca captação e intermediação, que a OAB declarou que vai combater (17/08/2026). Mantenha fora até haver parecer.
- Usar "jurídico", "advogado" ou símbolos/logos da OAB no nome da marca ou em chamadas.

### Cobrança por análise e canal por busca/SEO

- **Cobrança por análise: permitida** em princípio. A empresa vende software de leitura e relatório, não honorário. Estruture como serviço de software (preço por tamanho do documento, como na ideia), sem sucumbência ou percentual de ganho. Não achei vedação específica; o risco é de enquadramento, não de forma de cobrança.
- **Canal por busca/SEO: permitido.** Conteúdo informativo sobre cláusulas e direitos do consumidor é prática comum. Evite anúncio que prometa resultado ("economize X na ação", "ganhe a causa"), induza litígio ou use termos de captação de causas. Anúncios pagos com "advogado" no texto merecem cuidado extra.

### O que o MVP precisa ter

1. **Aviso na tela, no relatório e no PDF**, em linguagem clara, antes e depois da análise: ferramenta automatizada de informação, não é advogado, não é aconselhamento jurídico, pode errar, não cobre tudo; para decisão relevante, consulte um advogado. O aviso consta em lugar visível, sem estar escondido nos termos (CDC art. 6º, III, e art. 14).
2. **Consentimento e transparência:** aceite explícito dos termos e da política de privacidade; consentimento específico e destacado quando o upload puder trazer dado sensível (art. 11) e, se for esse o caminho, para a transferência internacional (art. 33, VIII); aviso de que o documento é enviado a um provedor de IA, com o país.
3. **Retenção e exclusão:** política com prazo curto e declarado para o documento enviado e o relatório; botão de exclusão da conta e dos arquivos; atendimento a pedidos do art. 18; sem treino de modelo com os documentos; contrato com o provedor com cláusulas-padrão da ANPD ou país adequado.
4. **Registro e segurança:** registro das operações (art. 37), criptografia em trânsito e em repouso, acesso mínimo, plano de resposta a incidente (art. 46).
5. **Redação do relatório:** sem verbos de aconselhamento no caso concreto; "perguntas para fazer à outra parte" deve ficar em forma de pergunta; indicar a regra pública que embasa cada alerta e o tipo de contrato (consumo ou não).
6. **Marca e copy revisadas por advogado** antes do lançamento (sem "advogado", "jurídico" como serviço, nem logo da OAB).

## Lacunas

- Texto integral da Recomendação 001/2024, da deliberação de 17/08/2026 e das ações da OAB SP e OAB RJ não foi lido; só as notícias.
- Resolução 616/2026 da OAB RJ não confirmada.
- Enquadramento de locação, trabalho e PJ fora do CDC não pesquisado.
- Nenhum caso brasileiro de ferramenta de análise de contrato para consumidor foi localizado, nem a favor nem contra.
