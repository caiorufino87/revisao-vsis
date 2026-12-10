/* Conteúdo do site: sistemas, sínteses e questões.
   Base: artigos indicados pela professora + ementa da disciplina,
   com as definições básicas de cada sistema que um sanitarista precisa saber. */

const TEMAS = [
  {
    id: "geral", nome: "SIS, PNIIS e informação no SUS", curto: "SIS e PNIIS", peso: "Alto",
    ementa: "Política Nacional de Informação e Informática em Saúde; e-Saúde; conceitos, fontes, fluxos, vantagens e limitações dos SIS.",
    sintese: [
      ["O que é um SIS", "Conjunto de pessoas, procedimentos e tecnologia que coleta, processa e transforma dados de saúde em <b>informação para decisão</b>: planejar, monitorar, avaliar e fazer vigilância nas três esferas de gestão. Dado vira informação quando é analisado; informação vira ação quando chega a quem decide."],
      ["Política Nacional de Informação e Informática em Saúde (PNIIS)", "Orienta o uso da informação e da tecnologia no SUS. Ideias centrais: informação em saúde como <b>bem público</b> e direito do cidadão; <b>democratização do acesso</b> e transparência; <b>confidencialidade, privacidade e segurança</b> dos dados pessoais; uso da informação para gestão, atenção e <b>controle social</b>; padronização e <b>interoperabilidade</b> entre sistemas."],
      ["e-Saúde e SUS Digital", "Estratégia de saúde digital: informatizar os pontos da Rede de Atenção à Saúde, usar <b>prontuário/registro eletrônico</b>, identificar o usuário (Cartão SUS) e permitir a <b>troca de informação</b> entre serviços e com o cidadão. O DATASUS (criado em 1990) desenvolve e mantém grande parte dos sistemas nacionais e divulga os dados pelo <b>TABNET</b> (on-line, aberto a qualquer pessoa), pelo <b>TabWin</b> (no computador) e por microdados."],
      ["Lógicas de funcionamento dos SIS nacionais", "<b>Monitoramento de eventos</b> de saúde pública: SIM, SINASC, SINAN. <b>Controle de produção, programas e repasses</b>: SIA, SIH, SI-PNI, Sisvan. <b>Cadastro</b>: CNES (estabelecimentos) e CADSUS (usuários). <b>Apoio à gestão e ao cuidado local</b>: e-SUS APS/SISAB, sistemas de regulação. Existem dezenas de SIS de base nacional (um levantamento contou 54 entre 2010 e 2018)."],
      ["Fragmentação e interoperabilidade", "Sistemas criados em épocas e setores diferentes, cada um “na sua caixinha”, geram <b>registro duplicado, retrabalho, inconsistências</b> e impedem ver o usuário de forma integral. <b>Interoperabilidade</b> é a capacidade de sistemas trocarem e usarem dados entre si segundo padrões comuns: <b>sintática</b> (formato das mensagens e arquivos) e <b>semântica</b> (mesmos termos e significados, como classificações e terminologias). Sem ela, a gestão tende a ser <b>reativa</b>, e não preventiva."],
      ["Qualidade da informação", "Dimensões que caem em prova: <b>cobertura</b> (quanto dos eventos reais o sistema capta), <b>completude</b> (campos preenchidos, sem “ignorado”/em branco), <b>consistência e confiabilidade</b> (dados coerentes e corretos), <b>oportunidade</b> (chegar a tempo de agir). A qualidade depende de todo o fluxo, da coleta à divulgação, e de <b>capacitação</b> contínua de quem preenche e digita."],
      ["Lembre na prova", "Cada sistema tem seu <b>instrumento padronizado</b>: SIM = DO; SINASC = DN; SINAN = fichas de notificação/investigação; SIH = AIH; SIA = BPA e APAC; CNES = fichas de cadastro; SISAB = fichas CDS e PEC. Indicadores muitas vezes combinam sistemas (ex.: mortalidade infantil = óbitos do SIM / nascidos vivos do SINASC)."]
    ],
    flash: [
      ["Para que servem os SIS?", "Para planejar, monitorar, avaliar e apoiar decisões e a vigilância nas três esferas."],
      ["Interoperabilidade semântica é…", "Usar os mesmos termos e significados (classificações, terminologias) entre sistemas."],
      ["Completude x cobertura?", "Completude = campos preenchidos. Cobertura = proporção dos eventos reais captados."],
      ["Onde qualquer pessoa consulta dados do DATASUS?", "No TABNET, tabulador on-line."]
    ]
  },
  {
    id: "sim", nome: "SIM: Sistema de Informações sobre Mortalidade", curto: "SIM", peso: "Alto",
    ementa: "Conteúdo 3 da ementa; oficina no R com o SIM.",
    sintese: [
      ["O que é", "Sistema nacional, criado em <b>1975</b>, que reúne os dados dos <b>óbitos</b> ocorridos no país. É a base das estatísticas de mortalidade e da vigilância do óbito."],
      ["Instrumento", "<b>Declaração de Óbito (DO)</b>, documento padronizado e obrigatório. É preenchida pelo <b>médico</b>: o que assistiu o paciente; nas mortes naturais sem assistência, o Serviço de Verificação de Óbito (SVO); nas <b>mortes por causas externas</b> (acidentes, homicídios, suicídios), o <b>IML</b>. Em locais sem médico, o óbito é registrado em cartório com testemunhas."],
      ["Fluxo", "A DO tem três vias: uma vai para a <b>secretaria municipal de saúde</b> (que digita no SIM), uma fica com a família para o <b>registro em cartório</b> e uma fica na unidade de saúde. Os dados sobem do município para o estado e o Ministério da Saúde."],
      ["Causa básica", "A DO registra a cadeia de causas, e o sistema trabalha com a <b>causa básica</b>: a doença ou lesão que iniciou a sucessão de eventos que levou à morte, ou as circunstâncias do acidente ou da violência. É codificada pela <b>CID-10</b>."],
      ["Para que serve", "Taxas de mortalidade geral e por causa, <b>mortalidade infantil</b> (com nascidos vivos do SINASC no denominador), <b>mortalidade materna</b>, mortalidade proporcional, anos de vida perdidos; vigilância e <b>investigação de óbitos</b> infantis, fetais, maternos e de mulheres em idade fértil; base para o plano de saúde e para identificar mortes evitáveis."],
      ["Limitações", "<b>Subnotificação</b> de óbitos em algumas regiões; <b>causas mal definidas</b> (ex.: “parada cardiorrespiratória” é modo de morrer, não causa; proporção alta indica baixa qualidade); campos em branco e inconsistências (ex.: “gestante do sexo masculino”); falta de capacitação de quem preenche e digita; <b>não conversa</b> com outros sistemas, o que limita análises integradas."]
    ],
    flash: [
      ["Instrumento do SIM?", "Declaração de Óbito (DO)."],
      ["Quem preenche a DO numa morte violenta?", "O médico do IML."],
      ["Parada cardiorrespiratória é boa causa de morte na DO?", "Não. É causa mal definida, pois é modo de morrer."],
      ["Taxa de mortalidade infantil usa quais sistemas?", "SIM (óbitos < 1 ano) no numerador e SINASC (nascidos vivos) no denominador."]
    ]
  },
  {
    id: "sinasc", nome: "SINASC: Sistema de Informações sobre Nascidos Vivos", curto: "SINASC", peso: "Médio-alto",
    ementa: "Conteúdo 4 da ementa; oficina no R com o SINASC.",
    sintese: [
      ["O que é", "Sistema nacional, implantado em <b>1990</b>, que registra todos os <b>nascidos vivos</b>. Mostra o perfil dos nascimentos, das mães, da gestação e do parto."],
      ["Instrumento", "<b>Declaração de Nascido Vivo (DN)</b>, emitida para <b>todo nascido vivo</b>, qualquer que seja a duração da gestação, o peso ou o tempo de vida. É preenchida no <b>estabelecimento onde ocorreu o parto</b>; em parto domiciliar, por profissional que assistiu ou pelo cartório."],
      ["Fluxo", "Uma via vai para a secretaria de saúde, uma fica com a família para o <b>registro civil</b> (a DN não substitui a certidão de nascimento) e uma fica na unidade."],
      ["Para que serve", "Indicadores de saúde materno-infantil: <b>baixo peso ao nascer</b> (&lt; 2.500 g), prematuridade, proporção de <b>cesáreas</b>, número de <b>consultas de pré-natal</b>, idade da mãe (gravidez na adolescência), anomalias congênitas, Apgar. É o <b>denominador</b> das taxas de mortalidade infantil e da razão de mortalidade materna."],
      ["Limitações", "Cobertura menor em algumas áreas (onde o SIH pode ajudar a captar nascimentos), campos incompletos e, como os demais, falta de integração com outros sistemas."]
    ],
    flash: [
      ["Instrumento do SINASC?", "Declaração de Nascido Vivo (DN)."],
      ["Quando se emite DN?", "Para todo nascido vivo, independentemente de peso, idade gestacional ou tempo de vida."],
      ["A DN substitui a certidão de nascimento?", "Não. A família leva a DN ao cartório para o registro civil."],
      ["Cite 3 indicadores do SINASC.", "Baixo peso ao nascer, proporção de cesáreas, consultas de pré-natal (também prematuridade, mães adolescentes)."]
    ]
  },
  {
    id: "sinan", nome: "SINAN: Sistema de Informação de Agravos de Notificação", curto: "SINAN", peso: "Médio-alto",
    ementa: "Conteúdo 5 da ementa; oficina no R com o SINAN.",
    sintese: [
      ["O que é", "Sistema da <b>vigilância epidemiológica</b> que recebe as notificações das doenças e agravos da <b>lista nacional de notificação compulsória</b> (ex.: dengue, tuberculose, hanseníase, sífilis, violências, acidentes de trabalho). Implantado nos anos 1990."],
      ["Instrumentos", "<b>Ficha Individual de Notificação</b> (dados do caso suspeito) e <b>Ficha Individual de Investigação</b> (dados clínicos, epidemiológicos e de encerramento do caso). Também a <b>notificação negativa</b>: informar que <b>não houve casos</b> no período, mostrando que a vigilância está ativa."],
      ["Quem e quando notifica", "Médicos, demais profissionais de saúde e responsáveis por estabelecimentos públicos e privados são obrigados a notificar; qualquer cidadão pode comunicar. Notifica-se já na <b>suspeita</b>, sem esperar confirmação. Prazos: <b>imediata (até 24 horas)</b> para agravos graves ou de alto risco, ou <b>semanal (até 7 dias)</b>."],
      ["Para que serve", "Incidência, prevalência, letalidade, detecção de <b>surtos e epidemias</b>, acompanhamento de tratamento e encerramento de casos, avaliação de programas de controle."],
      ["Limitações", "<b>Subnotificação</b> (casos que não chegam ao sistema; comparações com dados hospitalares já mostraram grande diferença, como na AIDS); fichas incompletas e casos não encerrados; <b>fragmentação</b> em várias versões (SINAN Net, Dengue/Chikungunya, Influenza)."]
    ],
    flash: [
      ["Instrumentos do SINAN?", "Ficha Individual de Notificação e Ficha Individual de Investigação."],
      ["Prazos de notificação?", "Imediata (até 24 h) ou semanal (até 7 dias)."],
      ["Precisa confirmar o caso antes de notificar?", "Não. Notifica-se a suspeita."],
      ["O que é notificação negativa?", "Informar que não houve casos no período."]
    ]
  },
  {
    id: "sih", nome: "SIH/SUS: Sistema de Informações Hospitalares", curto: "SIH", peso: "Alto",
    ementa: "Conteúdo 6 da ementa; oficina no R com SIH e SIA.",
    sintese: [
      ["O que é", "Sistema que registra as <b>internações</b> pagas pelo SUS em hospitais públicos e privados conveniados/contratados. É o principal sistema nacional de <b>morbidade hospitalar</b> (cerca de 12 milhões de internações por ano)."],
      ["Instrumento", "<b>Autorização de Internação Hospitalar (AIH)</b>, emitida após avaliação médica e autorização do gestor. Contém dados do paciente, do hospital, do diagnóstico (<b>CID-10 principal obrigatório</b> e secundários), dos procedimentos (tabela Sigtap), do tempo de permanência, valores e saída (alta, transferência, óbito)."],
      ["Lógica de pagamento", "Nasceu para <b>pagar</b> as internações, por isso seus dados seguem as regras de faturamento: só entra o que é pago pelo SUS, há teto de AIH por gestor e mudanças nas regras de pagamento mudam o que é registrado. Isso pode induzir a registrar procedimentos de maior valor."],
      ["Para que serve", "Causas de internação, internações por condições sensíveis à atenção primária, mortalidade hospitalar, tempo de permanência, custos, avaliação de hospitais e de acesso. Na <b>vigilância</b>, complementa SIM, SINAN e SINASC (ex.: captar mortes maternas e nascimentos não informados)."],
      ["Limitações", "<b>Não cobre a saúde suplementar</b> nem internações fora do SUS; a <b>unidade é a internação, não o paciente</b> (a mesma pessoa internada várias vezes conta várias vezes, e é difícil medir reinternação); diagnóstico menos confiável que dados como idade e sexo; poucos dados socioeconômicos; procedimentos pouco específicos (ex.: “cirurgias múltiplas”)."],
      ["CID na AIH", "O diagnóstico <b>principal</b> é a causa da internação; os <b>secundários</b>, comorbidades e complicações. Em lesões, a natureza da lesão vai como principal (cap. XIX da CID-10) e a <b>causa externa</b> como secundário (cap. XX). Ex.: fratura de fêmur (principal) por acidente de trânsito (secundário)."]
    ],
    flash: [
      ["Instrumento do SIH?", "AIH: Autorização de Internação Hospitalar."],
      ["O SIH inclui internações por plano de saúde?", "Não. Só as pagas pelo SUS."],
      ["Qual a unidade de registro do SIH?", "A internação, não o indivíduo."],
      ["Fratura por acidente de trânsito: o que é principal?", "A fratura (lesão). O acidente é o diagnóstico secundário (causa externa)."]
    ]
  },
  {
    id: "sia", nome: "SIA/SUS: Sistema de Informações Ambulatoriais", curto: "SIA", peso: "Médio-alto",
    ementa: "Conteúdo 2 da ementa; oficina no R com SIH e SIA.",
    sintese: [
      ["O que é", "Sistema que registra a <b>produção ambulatorial</b> dos estabelecimentos que atendem pelo SUS (consultas, exames, procedimentos, cirurgias ambulatoriais, medicamentos, órteses e próteses) para <b>processamento, controle e pagamento</b>."],
      ["Instrumentos", "<b>BPA</b> (Boletim de Produção Ambulatorial), consolidado ou individualizado, para procedimentos de atenção básica e média complexidade. <b>APAC</b> (Autorização de Procedimentos de Alta Complexidade/Alto Custo), que exige <b>autorização prévia</b> e identifica o paciente (ex.: terapia renal substitutiva, quimioterapia, radioterapia, medicamentos especializados). Os procedimentos seguem a <b>tabela Sigtap</b>."],
      ["Para que serve", "Conhecer a oferta e a produção ambulatorial, programar e controlar serviços, pagar prestadores, avaliar acesso e auditar."],
      ["Limitações", "Grande parte da produção não registra diagnóstico: em 2023, <b>76,6% das cirurgias ambulatoriais não tinham CID-10</b>, porque o código não é obrigatório em boa parte dos registros (na AIH é). Muitos registros sem sexo, idade ou raça/cor, e desigualdade regional (pior no Norte e Nordeste). Lógica de <b>pagamento</b>, como no SIH."],
      ["SIA, SIH e APS juntos", "SIA e SIH usam a mesma tabela (Sigtap) e a CID-10, mas não há <b>identificador único</b> do usuário entre eles, então não se acompanha a <b>trajetória do paciente</b> na rede. A APS usa também a <b>CIAP-2</b>, o que dificulta cruzar com SIA/SIH. Isso atrapalha as Redes de Atenção à Saúde."]
    ],
    flash: [
      ["Instrumentos do SIA?", "BPA e APAC."],
      ["Quando se usa APAC?", "Em procedimentos de alta complexidade/alto custo que exigem autorização prévia (ex.: hemodiálise, quimioterapia)."],
      ["Principal falha de dados do SIA?", "Falta de CID-10 (76,6% das cirurgias ambulatoriais em 2023)."],
      ["Que tabela padroniza procedimentos no SIA e no SIH?", "Tabela Sigtap (tabela SUS)."]
    ]
  },
  {
    id: "cnes", nome: "CNES: Cadastro Nacional de Estabelecimentos de Saúde", curto: "CNES", peso: "Médio",
    ementa: "Conteúdo 7 da ementa (estudo dirigido).",
    sintese: [
      ["O que é", "Cadastro de <b>todos os estabelecimentos de saúde</b> do país, <b>públicos e privados</b>, atendam ou não pelo SUS. Registra infraestrutura, <b>leitos</b>, <b>equipamentos</b>, serviços, habilitações e <b>profissionais</b> com sua carga horária."],
      ["Por que é central", "É a <b>base cadastral</b> dos outros sistemas: o código CNES identifica o estabelecimento na AIH, na APAC, no BPA, no SISAB etc. Sem cadastro atualizado, o estabelecimento não fatura pelo SUS. Faz parte do grupo de SIS de <b>cadastramento</b>, junto com o CADSUS (usuários)."],
      ["Para que serve", "Conhecer a <b>capacidade instalada</b> e a força de trabalho, calcular indicadores como leitos e equipamentos por habitante, planejar a rede, regular, credenciar e auditar."],
      ["Limitações", "Depende da <b>atualização</b> pelos estabelecimentos e gestores; cadastros desatualizados distorcem a oferta real."]
    ],
    flash: [
      ["O CNES cadastra só serviços do SUS?", "Não. Todos os estabelecimentos, públicos e privados."],
      ["O que o CNES registra?", "Estabelecimentos, leitos, equipamentos, serviços e profissionais."],
      ["Por que o CNES é base dos outros SIS?", "O código CNES identifica o estabelecimento nos registros de produção e no faturamento."]
    ]
  },
  {
    id: "sisab", nome: "SISAB e estratégia e-SUS APS", curto: "SISAB", peso: "Médio-alto",
    ementa: "Conteúdo 8 da ementa (seminário); e-SUS AB na ementa.",
    sintese: [
      ["Do SIAB ao SISAB", "O <b>SIAB</b> (1998) acompanhava as equipes de Saúde da Família com <b>dados consolidados</b> (totais por equipe), sem identificar o cidadão. Em <b>2013</b> foi criado o <b>SISAB</b>, operado pela estratégia <b>e-SUS AB</b> (hoje e-SUS APS), com <b>dados individualizados</b> por pessoa, o que permite acompanhar cada usuário."],
      ["O ecossistema", "<b>SISAB</b>: base nacional que recebe e consolida os dados da APS. <b>CDS</b> (Coleta de Dados Simplificada): fichas de cadastro, atendimento, visita domiciliar etc., digitadas depois, úteis onde há pouca informatização. <b>PEC</b> (Prontuário Eletrônico do Cidadão): prontuário usado na UBS informatizada durante o atendimento. <b>Sistemas próprios ou de terceiros</b> do município também podem enviar dados."],
      ["Para que serve", "Cadastro das pessoas e domicílios do território, produção das equipes, indicadores de desempenho, <b>financiamento da APS</b> (ex.: Previne Brasil, que usou cadastro e indicadores), e potencial para diagnóstico de saúde do território e planejamento local."],
      ["Limitações", "<b>Subutilização</b>: usado sobretudo para financiamento e pouco para planejar; falta de <b>integração</b> com outros SIS (ex.: dado de encaminhamento não disponível); <b>infraestrutura e internet</b> precárias, principalmente em áreas rurais remotas; dúvidas sobre a <b>qualidade</b> e subnotificação; digitação por quem não atendeu; profissionais que não veem sentido na coleta."],
      ["Classificações", "Na APS se registra com <b>CID-10</b> e/ou <b>CIAP-2</b> (Classificação Internacional de Atenção Primária), que inclui <b>motivos de consulta</b>, problemas e procedimentos. Isso enriquece o registro, mas dificulta cruzar com SIA e SIH."]
    ],
    flash: [
      ["Diferença central entre SIAB e SISAB?", "SIAB: dados consolidados. SISAB: dados individualizados."],
      ["O que é o PEC?", "Prontuário Eletrônico do Cidadão, usado na UBS informatizada."],
      ["E a CDS?", "Coleta de Dados Simplificada: fichas digitadas depois do atendimento."],
      ["Para que o SISAB mais tem sido usado?", "Para financiamento e monitoramento de programas, menos para planejamento."]
    ]
  },
  {
    id: "sisvan", nome: "Sisvan: Vigilância Alimentar e Nutricional", curto: "Sisvan", peso: "Médio",
    ementa: "Conteúdo 9 da ementa (seminário).",
    sintese: [
      ["O que é", "Sistema criado nos <b>anos 1990</b> para monitorar o <b>estado nutricional</b> (peso, altura, IMC, por fase da vida) e o <b>consumo alimentar</b> (marcadores de consumo) da população atendida na <b>atenção básica</b>. A vigilância nutricional faz parte das atribuições do SUS desde a Lei Orgânica da Saúde."],
      ["Como a cobertura cresceu", "Pela vinculação aos <b>programas assistenciais</b> e, principalmente, às <b>condicionalidades do Bolsa Família</b> (acompanhamento de crianças e gestantes), o que levou populações vulneráveis aos serviços e promove <b>equidade</b>."],
      ["Para que serve", "Prevalência de <b>desnutrição, baixa estatura, sobrepeso e obesidade</b>; planejamento de ações de alimentação e nutrição; dados de grupos <b>pouco representados em inquéritos</b>, como indígenas, quilombolas e ribeirinhos."],
      ["Limitações", "Cobertura desigual e baixa em locais de <b>difícil acesso</b>; poucos registros de <b>marcadores de consumo alimentar</b>; a população acompanhada é a que usa a APS (não é amostra de toda a população); e os dados ainda são <b>pouco usados</b> no planejamento e na avaliação."]
    ],
    flash: [
      ["O que o Sisvan monitora?", "Estado nutricional (antropometria) e consumo alimentar de quem é atendido na APS."],
      ["O que ampliou a cobertura do Sisvan?", "As condicionalidades do Bolsa Família."],
      ["Ponto forte do Sisvan?", "Dados de grupos vulneráveis pouco representados em inquéritos."]
    ]
  },
  {
    id: "vigitel", nome: "Vigitel: inquérito telefônico de fatores de risco", curto: "Vigitel", peso: "Médio",
    ementa: "Conteúdo 10 da ementa (seminário).",
    sintese: [
      ["O que é", "<b>Vigilância de Fatores de Risco e Proteção para Doenças Crônicas por Inquérito Telefônico</b>. Pesquisa <b>anual</b>, desde <b>2006</b>, com <b>adultos (18 anos ou mais)</b> das <b>capitais e do Distrito Federal</b>, por entrevista telefônica com amostra sorteada."],
      ["O que mede", "Fatores de risco e proteção para <b>doenças crônicas não transmissíveis (DCNT)</b>: tabagismo, excesso de peso e obesidade, consumo de frutas e hortaliças e de alimentos ultraprocessados, atividade física, consumo abusivo de álcool e diagnóstico referido de hipertensão e diabetes, entre outros."],
      ["Diferença dos outros SIS", "Não é registro contínuo de serviço (como SIM ou SIH): é <b>inquérito</b>, com <b>dado primário autorreferido</b> e amostra. Por isso informa também sobre quem não procura o serviço."],
      ["Limitações", "Só alcança quem tem <b>telefone</b> (o que exige <b>pesos de pós-estratificação</b> para representar a população), só <b>capitais</b>, e as informações são <b>autorreferidas</b> (podem ter viés de memória ou de resposta)."]
    ],
    flash: [
      ["Quem o Vigitel entrevista?", "Adultos (18+) das capitais e do DF, por telefone, todo ano."],
      ["O Vigitel monitora o quê?", "Fatores de risco e proteção para doenças crônicas não transmissíveis."],
      ["Principal limitação do Vigitel?", "Só quem tem telefone e só capitais; dado autorreferido."]
    ]
  }
];

/* Questões.
   t = sistema; n = "b" (básico) ou "a" (aprofundado);
   tipo = "me" (múltipla escolha), "ce" (certo ou errado) ou "rel" (relacione as colunas);
   c = índice da correta em o; sim = entra no simulado de 20. */
const QUESTOES = [
  /* ===== SIS, PNIIS e informação no SUS ===== */
  { t: "geral", n: "b", tipo: "me", sim: true,
    q: "Os Sistemas de Informação em Saúde (SIS) são ferramentas essenciais para a gestão e a vigilância no SUS. Assinale a alternativa correta sobre o papel desses sistemas:",
    o: ["Garantem, por si sós, dados sem erros e completos em todas as esferas de gestão.", "Servem apenas ao nível federal, sem utilidade para o planejamento municipal.", "Subsidiam o planejamento, o monitoramento, a avaliação e a tomada de decisão com base na situação de saúde da população.", "Substituem a análise epidemiológica feita pelas equipes de vigilância.", "Têm como única finalidade o pagamento de prestadores."], c: 2,
    e: "Os SIS transformam dados em informação para planejar, monitorar, avaliar e decidir nas três esferas. Não garantem qualidade sozinhos: ela depende do preenchimento correto, da capacitação e da análise de quem usa os dados." },
  { t: "geral", n: "b", tipo: "rel", sim: true,
    q: "Relacione o sistema de informação ao seu instrumento (documento) de coleta:",
    itens: ["SIM", "SINASC", "SINAN", "SIH/SUS"],
    afirm: ["Autorização de Internação Hospitalar (AIH)", "Ficha individual de notificação/investigação", "Declaração de Óbito (DO)", "Declaração de Nascido Vivo (DN)"],
    o: ["4 – 3 – 1 – 2", "4 – 1 – 3 – 2", "3 – 4 – 1 – 2", "2 – 3 – 4 – 1", "1 – 3 – 4 – 2"], c: 0,
    e: "SIH usa a AIH (4); SINAN usa as fichas de notificação e investigação (3); SIM usa a DO (1); SINASC usa a DN (2). Saber o instrumento de cada sistema é o básico mais cobrado." },
  { t: "geral", n: "a", tipo: "me", sim: false,
    q: "Num banco de dados de mortalidade, 30% dos registros estão com a variável raça/cor como “ignorada” ou em branco. Esse problema se refere principalmente a qual dimensão da qualidade da informação?",
    o: ["Cobertura", "Completude", "Oportunidade", "Acessibilidade", "Periodicidade"], c: 1,
    e: "Completude é o grau de preenchimento das variáveis. Cobertura é a proporção dos eventos reais que o sistema capta (ex.: quantos óbitos que aconteceram chegaram ao SIM). Oportunidade é o dado chegar a tempo de orientar a ação." },
  { t: "geral", n: "a", tipo: "me", sim: false,
    q: "Profissionais de uma UBS registram o mesmo atendimento em três sistemas diferentes, que não trocam dados entre si. Essa situação ilustra:",
    o: ["a interoperabilidade plena dos SIS do SUS.", "a fragmentação dos SIS, que gera retrabalho, duplicidade de registros e risco de inconsistências, e mostra a necessidade de interoperabilidade.", "uma exigência da Política Nacional de Informação e Informática em Saúde.", "um mecanismo de controle de qualidade recomendado para evitar erros.", "a integração entre SISAB e SIH."], c: 1,
    e: "Sistemas criados por setores diferentes, cada um com sua lógica, levam a registro redundante, retrabalho e dados inconsistentes, além de impedir uma visão integral do usuário. A interoperabilidade (troca de dados segundo padrões comuns) é a resposta defendida pela política de informação." },
  { t: "geral", n: "a", tipo: "ce", sim: false,
    q: "A interoperabilidade semântica refere-se à padronização de termos e significados (como classificações e terminologias), enquanto a interoperabilidade sintática refere-se ao formato padronizado das mensagens e arquivos trocados entre sistemas.",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. Sintática = estrutura/formato da troca (mensagens, arquivos). Semântica = significado compartilhado (o mesmo código quer dizer a mesma coisa em todos os sistemas)." },
  { t: "geral", n: "b", tipo: "me", sim: true,
    q: "Considerando as diretrizes da Política Nacional de Informação e Informática em Saúde (PNIIS), assinale a alternativa que NÃO está de acordo com a política:",
    o: ["Tratar a informação em saúde como bem público, que apoia a gestão e o controle social.", "Democratizar o acesso às informações de saúde, com transparência.", "Garantir a confidencialidade, a privacidade e a segurança dos dados pessoais dos usuários.", "Promover padrões que permitam a integração e a interoperabilidade dos sistemas.", "Restringir o acesso às informações agregadas de saúde aos gestores federais, para evitar seu uso pela sociedade."], c: 4,
    e: "A PNIIS defende o contrário: democratização e transparência da informação, inclusive para o controle social. O que deve ser protegido são os dados pessoais identificáveis (confidencialidade e privacidade), não as informações agregadas." },
  { t: "geral", n: "a", tipo: "me", sim: false,
    q: "Sobre a estratégia de e-Saúde (saúde digital) no SUS, é correto afirmar que ela busca:",
    o: ["substituir o SUS por serviços privados de telessaúde.", "informatizar os pontos da Rede de Atenção à Saúde, com registro eletrônico e identificação do usuário, permitindo a troca de informações entre serviços e com o cidadão.", "eliminar a necessidade de proteger os dados pessoais de saúde.", "centralizar todos os dados apenas em papel no nível federal.", "criar um sistema diferente para cada programa do Ministério da Saúde."], c: 1,
    e: "A saúde digital pretende informatizar a rede, usar prontuário/registro eletrônico, identificar o usuário (Cartão SUS) e integrar informações, sempre com segurança e privacidade. Criar um sistema por programa é justamente o que gerou a fragmentação." },
  { t: "geral", n: "b", tipo: "me", sim: false,
    q: "Um estudante quer saber o número de óbitos por doenças do aparelho circulatório no seu município, sem precisar de senha nem instalar programas. A ferramenta adequada do DATASUS é:",
    o: ["TABNET, tabulador on-line aberto a qualquer pessoa.", "PEC, prontuário da UBS.", "APAC, autorização de alta complexidade.", "CDS, ficha de coleta da atenção primária.", "AIH, autorização de internação."], c: 0,
    e: "O TABNET permite a qualquer cidadão montar tabelas com dados agregados dos sistemas nacionais. O TabWin faz o mesmo no computador, com mais recursos, e os microdados permitem análises em programas como o R." },
  { t: "geral", n: "a", tipo: "me", sim: false,
    q: "Os SIS nacionais podem ser agrupados pela sua principal lógica de funcionamento. Assinale a associação correta:",
    o: ["SIM, SINASC e SINAN: controle de pagamento de prestadores.", "SIA e SIH: monitoramento de eventos vitais.", "SIM, SINASC e SINAN: monitoramento de eventos relevantes para a saúde pública; SIA e SIH: controle da produção e de repasses financeiros; CNES: cadastro.", "CNES: notificação de agravos.", "SISAB: inquérito telefônico."], c: 2,
    e: "Óbitos, nascimentos e agravos são eventos de saúde pública monitorados de forma contínua. SIA e SIH nasceram para controlar a produção e pagar serviços. CNES (e CADSUS) são sistemas de cadastro." },
  { t: "geral", n: "b", tipo: "me", sim: false,
    q: "O SI-PNI (Sistema de Informação do Programa Nacional de Imunizações) tem como principal finalidade:",
    o: ["registrar óbitos por doenças imunopreveníveis.", "registrar as doses de vacinas aplicadas e controlar os imunobiológicos, permitindo calcular coberturas vacinais.", "cadastrar estabelecimentos de saúde.", "pagar internações por doenças infecciosas.", "notificar eventos de surtos alimentares."], c: 1,
    e: "O SI-PNI registra vacinados e doses aplicadas, controla estoques e distribuição de imunobiológicos e permite acompanhar a cobertura vacinal. É um sistema ligado ao controle de um programa nacional." },

  /* ===== SIM ===== */
  { t: "sim", n: "b", tipo: "me", sim: true,
    q: "Sobre o Sistema de Informações sobre Mortalidade (SIM), é correto afirmar:",
    o: ["Seu instrumento é a Declaração de Óbito (DO), documento padronizado preenchido pelo médico.", "Seu instrumento é a AIH, preenchida pelo hospital.", "Registra apenas óbitos ocorridos em hospitais do SUS.", "A DO pode ser preenchida por qualquer familiar do falecido.", "Registra somente óbitos por doenças de notificação compulsória."], c: 0,
    e: "O SIM reúne todos os óbitos do país, ocorridos em qualquer lugar, a partir da DO, que é preenchida pelo médico. Só em localidades sem médico o registro é feito em cartório, com declarante e testemunhas." },
  { t: "sim", n: "b", tipo: "ce", sim: false,
    q: "Nas mortes por causas externas (acidentes, homicídios e suicídios), a Declaração de Óbito deve ser emitida pelo médico do Instituto Médico Legal (IML).",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. Mortes violentas ou suspeitas passam pelo IML. Já as mortes naturais sem assistência médica podem ser encaminhadas ao Serviço de Verificação de Óbito (SVO)." },
  { t: "sim", n: "a", tipo: "me", sim: true,
    q: "Nas estatísticas de mortalidade, a causa básica de morte é definida como:",
    o: ["a última complicação que o paciente apresentou antes de morrer.", "a doença ou lesão que iniciou a sucessão de eventos que levou diretamente à morte, ou as circunstâncias do acidente ou violência que produziu a lesão fatal.", "qualquer doença que o paciente tinha, mesmo sem relação com o óbito.", "o modo de morrer, como a parada cardiorrespiratória.", "a causa escolhida pela família no cartório."], c: 1,
    e: "A causa básica é a que iniciou a cadeia de eventos. É ela que entra nas estatísticas, codificada pela CID-10, porque é onde a prevenção pode agir." },
  { t: "sim", n: "a", tipo: "me", sim: false,
    q: "Um município apresenta alta proporção de óbitos por “causas mal definidas”, com muitas DO registrando “parada cardiorrespiratória” como causa. Isso indica principalmente:",
    o: ["boa qualidade da informação, pois a parada cardiorrespiratória é a causa real de todo óbito.", "problemas na qualidade da informação sobre causas de morte, já que a parada cardiorrespiratória é modo de morrer e não causa, o que pode refletir preenchimento inadequado e pouco acesso a diagnóstico.", "aumento real das doenças cardíacas no município.", "que o SIM não utiliza a CID-10.", "que os óbitos foram todos por causas externas."], c: 1,
    e: "A proporção de causas mal definidas é um indicador clássico de qualidade do SIM. Parada cardiorrespiratória é consequência; quando investigadas, muitas dessas mortes se revelam neoplasias ou doenças circulatórias, por exemplo. A solução passa por capacitar quem preenche a DO e investigar os óbitos." },
  { t: "sim", n: "b", tipo: "me", sim: true,
    q: "Para calcular a taxa de mortalidade infantil de um município, o gestor deve usar:",
    o: ["óbitos de menores de 1 ano do SIM no numerador e nascidos vivos do SINASC no denominador.", "internações de menores de 1 ano do SIH no numerador e população do CNES no denominador.", "casos notificados no SINAN no numerador e nascidos vivos do SIM no denominador.", "óbitos do SINASC no numerador e partos do SIA no denominador.", "apenas os dados do SISAB."], c: 0,
    e: "Taxa de mortalidade infantil = óbitos de menores de 1 ano (SIM) / nascidos vivos (SINASC) × 1.000. Mostra como os sistemas se complementam e por que a cobertura dos dois importa." },
  { t: "sim", n: "a", tipo: "me", sim: false,
    q: "Sobre as limitações do SIM, assinale a alternativa INCORRETA:",
    o: ["Ainda há subnotificação de óbitos em algumas regiões e localidades.", "Podem ocorrer inconsistências, como óbito de gestante registrado com sexo masculino.", "Campos importantes podem ficar em branco, exigindo resgate da informação.", "A falta de integração com outros sistemas limita análises mais amplas.", "Por ser obrigatório, o SIM tem cobertura completa e homogênea em todas as regiões, sem necessidade de qualificação dos dados."], c: 4,
    e: "A obrigatoriedade da DO não garante cobertura completa: há sub-registro desigual entre regiões, e as secretarias fazem rotinas de qualificação (consistência e completitude) e investigação de óbitos antes de fechar a base." },

  /* ===== SINASC ===== */
  { t: "sinasc", n: "b", tipo: "me", sim: true,
    q: "O Sistema de Informações sobre Nascidos Vivos (SINASC) tem como instrumento de coleta:",
    o: ["a Declaração de Óbito (DO).", "a Declaração de Nascido Vivo (DN), emitida pelo estabelecimento onde ocorreu o parto.", "a certidão de nascimento emitida pelo cartório.", "a AIH do parto.", "a ficha de cadastro individual da UBS."], c: 1,
    e: "A DN é o documento padronizado do SINASC, preenchido no estabelecimento de saúde onde ocorreu o parto. Ela é usada pela família para o registro civil, mas não é a certidão." },
  { t: "sinasc", n: "b", tipo: "ce", sim: true,
    q: "A Declaração de Nascido Vivo deve ser emitida para todo nascido vivo, independentemente da duração da gestação, do peso ao nascer ou do tempo que a criança sobreviveu.",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. Qualquer sinal de vida após o nascimento caracteriza nascido vivo. Se a criança morrer logo depois, são emitidas a DN e a DO." },
  { t: "sinasc", n: "a", tipo: "me", sim: false,
    q: "Qual dos indicadores abaixo NÃO pode ser calculado apenas com os dados do SINASC?",
    o: ["Proporção de nascidos vivos com baixo peso ao nascer.", "Proporção de partos cesáreos.", "Proporção de nascidos vivos de mães adolescentes.", "Proporção de gestantes com 7 ou mais consultas de pré-natal.", "Taxa de mortalidade neonatal."], c: 4,
    e: "A mortalidade neonatal precisa dos óbitos (SIM) no numerador; o SINASC entra só no denominador. Os demais indicadores saem direto das variáveis da DN (peso, tipo de parto, idade da mãe, consultas de pré-natal)." },
  { t: "sinasc", n: "b", tipo: "ce", sim: false,
    q: "A Declaração de Nascido Vivo substitui a certidão de nascimento, dispensando o registro civil em cartório.",
    o: ["Certo", "Errado"], c: 1,
    e: "Errado. Uma via da DN fica com a família justamente para que ela faça o registro civil no cartório. A DN é um documento de saúde (epidemiológico), não de cidadania." },

  /* ===== SINAN ===== */
  { t: "sinan", n: "b", tipo: "me", sim: true,
    q: "O Sistema de Informação de Agravos de Notificação (SINAN) é alimentado principalmente por:",
    o: ["Declarações de Óbito.", "Fichas individuais de notificação e de investigação de doenças e agravos da lista nacional de notificação compulsória.", "Boletins de produção ambulatorial.", "Entrevistas telefônicas com adultos.", "Autorizações de internação hospitalar."], c: 1,
    e: "O SINAN é o sistema da vigilância epidemiológica: recebe a notificação do caso (ficha de notificação) e os dados da investigação e do encerramento (ficha de investigação) dos agravos de notificação compulsória." },
  { t: "sinan", n: "b", tipo: "ce", sim: true,
    q: "A notificação compulsória possui prazos distintos conforme o agravo ou evento de saúde pública, podendo ser imediata (em até 24 horas) ou semanal (em até 7 dias).",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. Agravos graves ou de alto risco de disseminação exigem notificação imediata (até 24 h); os demais, notificação semanal (até 7 dias)." },
  { t: "sinan", n: "a", tipo: "me", sim: false,
    q: "Um enfermeiro atende um paciente com quadro compatível com uma doença de notificação compulsória, mas os exames ainda não saíram. A conduta correta é:",
    o: ["aguardar a confirmação laboratorial para notificar.", "notificar apenas se o paciente for internado.", "notificar o caso suspeito, sem esperar a confirmação, pois a notificação é obrigatória para os profissionais de saúde.", "deixar a notificação a cargo exclusivo do médico.", "notificar só ao fim do mês, junto com os demais casos."], c: 2,
    e: "Notifica-se a suspeita: esperar a confirmação atrasa as medidas de controle. A obrigação vale para médicos, demais profissionais de saúde e responsáveis por estabelecimentos públicos e privados." },
  { t: "sinan", n: "a", tipo: "me", sim: false,
    q: "No SINAN, a “notificação negativa” corresponde a:",
    o: ["descartar um caso suspeito após investigação.", "informar que não houve casos de determinado agravo no período, mostrando que a vigilância está ativa.", "excluir notificações duplicadas.", "notificar um agravo que não está na lista nacional.", "recusar-se a notificar por falta de exames."], c: 1,
    e: "A notificação negativa permite diferenciar “não houve casos” de “ninguém informou”. Sem ela, um silêncio no sistema poderia esconder subnotificação." },
  { t: "sinan", n: "a", tipo: "me", sim: false,
    q: "Sobre as limitações do SINAN, assinale a alternativa correta:",
    o: ["Não há subnotificação, pois a notificação é compulsória.", "A subnotificação é uma limitação importante; comparações com dados hospitalares já revelaram casos internados que não haviam sido notificados, o que mostra o papel de outras fontes como complemento à vigilância.", "O SINAN dispensa investigação e encerramento dos casos.", "O SINAN é um sistema único, sem versões ou módulos separados.", "Os dados do SINAN não servem para detectar surtos."], c: 1,
    e: "Obrigatoriedade não garante notificação. Por isso a vigilância usa fontes complementares, como o SIH. O sistema também já teve versões separadas por agravo (ex.: dengue/chikungunya e influenza), um exemplo de fragmentação." },

  /* ===== SIH ===== */
  { t: "sih", n: "b", tipo: "me", sim: true,
    q: "O Sistema de Informações Hospitalares do SUS (SIH/SUS) tem como documento base:",
    o: ["a Declaração de Óbito.", "a Autorização de Internação Hospitalar (AIH), usada para o pagamento das internações em hospitais públicos e privados conveniados ao SUS.", "o Boletim de Produção Ambulatorial.", "a ficha de notificação compulsória.", "o prontuário eletrônico da UBS."], c: 1,
    e: "A AIH registra cada internação paga pelo SUS (diagnóstico, procedimentos, permanência, valores, tipo de saída). Por ter nascido para pagar, o SIH carrega a lógica do faturamento." },
  { t: "sih", n: "b", tipo: "ce", sim: true,
    q: "O SIH/SUS registra todas as internações hospitalares do país, inclusive as custeadas por planos privados de saúde.",
    o: ["Certo", "Errado"], c: 1,
    e: "Errado. O SIH só registra as internações pagas pelo SUS. Internações da saúde suplementar ou particulares ficam de fora, por isso a cobertura do SIH sobre o total de internações varia entre estados." },
  { t: "sih", n: "a", tipo: "me", sim: true,
    q: "Uma limitação importante do SIH/SUS para estudos epidemiológicos é que:",
    o: ["a unidade de registro é a internação e não o indivíduo, de modo que a mesma pessoa internada várias vezes é contada várias vezes, o que pode superestimar a magnitude de um agravo e dificulta medir reinternações.", "não registra o sexo nem a idade do paciente.", "não utiliza a CID-10.", "registra apenas óbitos hospitalares.", "não informa o município de residência."], c: 0,
    e: "Como cada AIH é uma internação, o sistema não segue a pessoa. Outras limitações: só internações do SUS, diagnóstico menos confiável que as variáveis demográficas e poucos dados socioeconômicos." },
  { t: "sih", n: "a", tipo: "me", sim: false,
    q: "Por ter sido criado para pagamento, o SIH/SUS tem dados influenciados pelas regras de faturamento. Assinale a alternativa que expressa corretamente essa relação:",
    o: ["Regras de pagamento não interferem no que é registrado.", "Mudanças nas regras de pagamento e o valor dos procedimentos podem influenciar o que se registra (ex.: tendência a registrar procedimentos de maior valor), o que afeta o uso epidemiológico dos dados.", "O diagnóstico é sempre mais confiável que idade e sexo.", "O teto de AIH garante que todas as internações sejam registradas.", "Hospitais que recebem por orçamento registram mais internações do que os pagos por AIH."], c: 1,
    e: "Variáveis como idade, sexo, tempo de permanência e óbito são confiáveis, mas o diagnóstico e o procedimento podem sofrer influência do pagamento (inclusive fraudes). Tetos de AIH e hospitais pagos por orçamento podem gerar sub-registro." },
  { t: "sih", n: "a", tipo: "me", sim: false,
    q: "Sobre o uso do SIH/SUS como fonte complementar para a vigilância em saúde, é correto afirmar:",
    o: ["O SIH não tem utilidade para a vigilância.", "O SIH pode ajudar a identificar mortes maternas não informadas ao SIM, captar nascimentos em áreas de baixa cobertura do SINASC e revelar casos não notificados ao SINAN.", "Doenças atendidas só em emergência ou ambulatório são bem representadas no SIH.", "O SIH substitui o SINAN na notificação compulsória.", "O SIH não permite desagregar dados por hospital."], c: 1,
    e: "O SIH é rápido, de grande volume e de fácil acesso, e serve para validar e complementar outros sistemas. Representa bem doenças que quase sempre exigem internação (ex.: meningites, tétano, leishmaniose visceral) e mal as tratadas fora do hospital." },
  { t: "sih", n: "b", tipo: "me", sim: false,
    q: "Um paciente é internado no SUS por fratura de fêmur causada por acidente de trânsito. Na AIH, o correto é registrar:",
    o: ["o acidente de trânsito como diagnóstico principal e a fratura como secundário.", "a fratura como diagnóstico principal e o acidente de trânsito (causa externa) como diagnóstico secundário.", "apenas o acidente, sem a lesão.", "nenhum diagnóstico, pois a CID-10 não é obrigatória na AIH.", "a parada cardiorrespiratória como diagnóstico principal."], c: 1,
    e: "Na AIH, o CID-10 principal é obrigatório e indica a causa da internação: a lesão (capítulo XIX). A causa externa (capítulo XX) entra como secundário. Isso permite estudar violências e acidentes pelo SIH." },

  /* ===== SIA ===== */
  { t: "sia", n: "b", tipo: "me", sim: true,
    q: "O Sistema de Informações Ambulatoriais do SUS (SIA/SUS) tem como principal finalidade:",
    o: ["registrar óbitos ocorridos em ambulatórios.", "registrar a produção ambulatorial dos estabelecimentos que atendem pelo SUS, para processamento, controle e pagamento.", "notificar doenças de notificação compulsória.", "cadastrar profissionais de saúde.", "acompanhar o estado nutricional da população."], c: 1,
    e: "O SIA recebe a produção ambulatorial (consultas, exames, procedimentos, cirurgias ambulatoriais, medicamentos) e, como o SIH, segue a lógica de controle e pagamento, com procedimentos da tabela Sigtap." },
  { t: "sia", n: "b", tipo: "rel", sim: true,
    q: "Relacione o instrumento de registro à produção que ele registra:",
    itens: ["BPA (Boletim de Produção Ambulatorial)", "APAC (Autorização de Procedimentos de Alta Complexidade/Alto Custo)", "AIH (Autorização de Internação Hospitalar)"],
    afirm: ["Internações hospitalares pagas pelo SUS.", "Procedimentos ambulatoriais de alto custo que exigem autorização prévia e identificação do paciente, como hemodiálise e quimioterapia.", "Procedimentos ambulatoriais de atenção básica e média complexidade, registrados de forma consolidada ou individualizada."],
    o: ["3 – 2 – 1", "1 – 2 – 3", "2 – 3 – 1", "3 – 1 – 2"], c: 0,
    e: "AIH = internação (SIH). APAC = alta complexidade/alto custo no ambulatório, com autorização prévia (SIA). BPA = demais procedimentos ambulatoriais (SIA)." },
  { t: "sia", n: "a", tipo: "me", sim: false,
    q: "Em 2023, cerca de três quartos das cirurgias ambulatoriais registradas no SIA não tinham diagnóstico (CID-10) informado. A principal implicação disso para a gestão do SUS é:",
    o: ["nenhuma, pois o diagnóstico não importa para o planejamento.", "a dificuldade de conhecer o perfil epidemiológico e as necessidades de saúde de quem é atendido, o que prejudica o planejamento, a alocação de recursos e a avaliação.", "o aumento automático dos repasses federais.", "a garantia de que os dados do SIA são mais completos que os do SIH.", "a eliminação da necessidade de auditoria."], c: 1,
    e: "Sem diagnóstico, sabe-se o que foi feito, mas não para quem nem por quê. Isso ocorre porque o CID-10 não é obrigatório em boa parte da produção ambulatorial (na AIH é). O problema é maior no Norte e Nordeste e em grupos vulneráveis." },
  { t: "sia", n: "a", tipo: "ce", sim: false,
    q: "SIA e SIH usam a mesma tabela de procedimentos (Sigtap), mas a ausência de um identificador único do usuário entre os sistemas impede acompanhar a trajetória do paciente entre o ambulatório e o hospital, o que dificulta a organização das Redes de Atenção à Saúde.",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. Sem um identificador comum, não dá para ver o histórico de atendimentos e encaminhamentos de uma pessoa entre os níveis de atenção. A atenção primária ainda usa a CIAP-2, o que torna o cruzamento mais difícil." },

  /* ===== CNES ===== */
  { t: "cnes", n: "b", tipo: "me", sim: true,
    q: "O Cadastro Nacional de Estabelecimentos de Saúde (CNES) tem como objetivo:",
    o: ["registrar as internações hospitalares.", "cadastrar todos os estabelecimentos de saúde do país, públicos e privados, com suas instalações, leitos, equipamentos, serviços e profissionais.", "notificar agravos de saúde pública.", "cadastrar apenas as UBS.", "registrar os óbitos fetais."], c: 1,
    e: "O CNES é o retrato da capacidade instalada do país: estabelecimentos (SUS ou não), leitos, equipamentos, serviços, habilitações e profissionais com carga horária." },
  { t: "cnes", n: "a", tipo: "me", sim: false,
    q: "Por que o CNES é considerado uma base para os demais sistemas de informação do SUS?",
    o: ["Porque registra as causas de morte.", "Porque o código CNES identifica o estabelecimento nos registros de produção (AIH, APAC, BPA, SISAB), e o cadastro atualizado é necessário para o faturamento e para o planejamento da rede.", "Porque substitui o SIA e o SIH.", "Porque contém o prontuário de todos os usuários.", "Porque é atualizado apenas a cada dez anos."], c: 1,
    e: "Sem o estabelecimento cadastrado, a produção não é processada. O CNES também permite calcular indicadores de oferta, como leitos e equipamentos por habitante, e apoia regulação, credenciamento e auditoria." },
  { t: "cnes", n: "b", tipo: "ce", sim: false,
    q: "O CNES cadastra apenas os estabelecimentos públicos que prestam serviços ao SUS.",
    o: ["Certo", "Errado"], c: 1,
    e: "Errado. O CNES inclui todos os estabelecimentos de saúde, públicos e privados, conveniados ou não ao SUS." },

  /* ===== SISAB ===== */
  { t: "sisab", n: "b", tipo: "me", sim: true,
    q: "A principal diferença entre o antigo SIAB e o SISAB, operado pela estratégia e-SUS APS, é que:",
    o: ["o SIAB tinha dados individualizados e o SISAB tem apenas dados consolidados.", "o SIAB trabalhava com dados consolidados por equipe, enquanto o SISAB trabalha com dados individualizados por cidadão.", "o SISAB registra apenas internações.", "o SIAB foi criado depois do SISAB.", "o SISAB não recebe dados das equipes de Saúde da Família."], c: 1,
    e: "O SIAB (1998) só mostrava totais. O SISAB (2013) recebe registros por pessoa, o que permite acompanhar cada usuário, montar listas de cuidado e ter dados mais confiáveis." },
  { t: "sisab", n: "b", tipo: "rel", sim: true,
    q: "Relacione os componentes da estratégia e-SUS APS às suas funções:",
    itens: ["SISAB", "CDS (Coleta de Dados Simplificada)", "PEC (Prontuário Eletrônico do Cidadão)", "Sistemas próprios ou de terceiros"],
    afirm: ["Prontuário eletrônico usado na UBS informatizada durante o atendimento.", "Base nacional que recebe e consolida os dados da atenção primária.", "Softwares contratados ou desenvolvidos pelo município ou estado que enviam dados à base nacional.", "Fichas (cadastro, atendimento, visita domiciliar) digitadas depois, úteis onde há pouca informatização."],
    o: ["3 – 1 – 4 – 2", "1 – 3 – 4 – 2", "3 – 1 – 2 – 4", "2 – 1 – 4 – 3", "3 – 4 – 1 – 2"], c: 0,
    e: "PEC = prontuário (3); SISAB = base nacional (1); sistemas próprios/terceiros (4); CDS = fichas (2). CDS e PEC são as portas de entrada; o SISAB é o repositório." },
  { t: "sisab", n: "a", tipo: "me", sim: false,
    q: "Estudos sobre o uso do SISAB apontam que seus dados têm sido usados principalmente para:",
    o: ["planejamento local e análise da situação de saúde do território pelos gestores.", "monitorar o financiamento e a adesão a programas da atenção primária, havendo subutilização do sistema para planejamento e tomada de decisão.", "notificação de agravos compulsórios.", "faturamento de internações.", "pesquisas que comprovaram a alta qualidade dos seus dados."], c: 1,
    e: "O SISAB tem muitos dados, mas é usado sobretudo para financiamento (ex.: Previne Brasil) e informatização. Seu potencial para planejar, monitorar e avaliar as ações da APS ainda é pouco explorado." },
  { t: "sisab", n: "a", tipo: "me", sim: false,
    q: "Assinale a alternativa que NÃO corresponde a uma limitação do SISAB/e-SUS APS:",
    o: ["Falta de computadores e de internet, sobretudo em áreas rurais remotas.", "Digitação da produção por pessoas que não fizeram o atendimento.", "Pouca integração com outros sistemas, como a falta de dados de encaminhamento disponíveis para análise.", "Sensação dos profissionais de que os dados coletados não voltam para a equipe.", "Impossibilidade de registrar dados individualizados dos usuários."], c: 4,
    e: "Registrar dados individualizados é justamente o avanço do SISAB em relação ao SIAB. As outras alternativas são limitações reais, ligadas a infraestrutura, capacitação, integração e ao uso dos dados." },
  { t: "sisab", n: "b", tipo: "ce", sim: false,
    q: "Na atenção primária, além da CID-10, pode-se usar a CIAP-2 (Classificação Internacional de Atenção Primária), que permite registrar motivos de consulta e problemas referidos pelo usuário.",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. A CIAP-2 combina motivo da consulta, problema avaliado e procedimento. É adequada à APS, mas dificulta o cruzamento com SIA e SIH, que usam só CID-10 e Sigtap." },

  /* ===== Sisvan ===== */
  { t: "sisvan", n: "b", tipo: "me", sim: true,
    q: "O Sistema de Vigilância Alimentar e Nutricional (Sisvan) tem como objetivo principal:",
    o: ["registrar internações por desnutrição.", "monitorar o estado nutricional e o consumo alimentar da população atendida na atenção básica.", "realizar inquéritos telefônicos sobre fatores de risco.", "cadastrar estabelecimentos que vendem alimentos.", "notificar surtos de doenças transmitidas por alimentos."], c: 1,
    e: "O Sisvan reúne dados antropométricos (peso, altura) e marcadores de consumo alimentar de quem é acompanhado na APS, para apoiar ações de alimentação e nutrição." },
  { t: "sisvan", n: "a", tipo: "me", sim: false,
    q: "A vinculação do acompanhamento nutricional às condicionalidades do Programa Bolsa Família contribuiu para o Sisvan porque:",
    o: ["reduziu o número de pessoas acompanhadas.", "ampliou a cobertura do sistema e o acesso de populações vulneráveis à atenção básica, favorecendo a equidade.", "transferiu o Sisvan para a assistência social.", "tornou o Sisvan um inquérito populacional representativo de todo o país.", "eliminou as desigualdades regionais de cobertura."], c: 1,
    e: "As condicionalidades levaram crianças e gestantes de famílias vulneráveis aos serviços, aumentando a cobertura. Mas a população acompanhada continua sendo a que usa a APS, e persistem desigualdades regionais." },
  { t: "sisvan", n: "a", tipo: "me", sim: false,
    q: "Sobre as potencialidades e limitações do Sisvan, assinale a alternativa correta:",
    o: ["Não permite analisar povos e comunidades tradicionais.", "Oferece indicadores de grupos pouco representados em inquéritos, como indígenas e quilombolas, mas tem cobertura desigual, poucos registros de consumo alimentar e uso ainda limitado dos dados no planejamento.", "Tem cobertura completa e homogênea em todo o território.", "Seus dados já são plenamente usados na gestão das ações de nutrição.", "Registra apenas adultos."], c: 1,
    e: "O Sisvan mostra, por exemplo, diferenças de baixo peso, baixa estatura e obesidade entre comunidades tradicionais. Os desafios são cobertura em locais de difícil acesso, marcadores de consumo e, principalmente, usar os dados para planejar e avaliar." },

  /* ===== Vigitel ===== */
  { t: "vigitel", n: "b", tipo: "me", sim: true,
    q: "O Vigitel (Vigilância de Fatores de Risco e Proteção para Doenças Crônicas por Inquérito Telefônico) caracteriza-se por:",
    o: ["registrar os óbitos por doenças crônicas.", "ser um inquérito telefônico anual com adultos das capitais e do Distrito Federal sobre fatores de risco e proteção para doenças crônicas não transmissíveis.", "notificar casos de hipertensão e diabetes ao SINAN.", "acompanhar o estado nutricional de crianças na APS.", "ser um censo domiciliar de toda a população brasileira."], c: 1,
    e: "O Vigitel entrevista por telefone, todo ano desde 2006, amostras de adultos (18+) das 26 capitais e do DF, sobre tabagismo, alimentação, atividade física, álcool, excesso de peso e doenças referidas." },
  { t: "vigitel", n: "a", tipo: "me", sim: false,
    q: "Em relação aos sistemas baseados em registros de serviços (como SIM e SIH), o Vigitel se diferencia porque:",
    o: ["usa dados secundários de prontuários.", "é um inquérito com dados primários autorreferidos de uma amostra, o que permite conhecer fatores de risco também de quem não procura os serviços, mas depende de pesos estatísticos para corrigir o fato de só alcançar quem tem telefone.", "registra todos os eventos de forma contínua e obrigatória.", "cobre toda a população rural.", "não tem nenhuma limitação metodológica."], c: 1,
    e: "Inquéritos captam comportamentos que os serviços não registram. As limitações do Vigitel: só quem tem telefone (corrigido com pesos de pós-estratificação), só capitais e respostas autorreferidas." },
  { t: "vigitel", n: "b", tipo: "ce", sim: false,
    q: "Entre os indicadores monitorados pelo Vigitel estão tabagismo, excesso de peso, consumo de frutas e hortaliças, prática de atividade física e consumo abusivo de bebidas alcoólicas.",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. São fatores de risco e de proteção para as doenças crônicas não transmissíveis, além de diagnóstico referido de hipertensão e diabetes." }
];
