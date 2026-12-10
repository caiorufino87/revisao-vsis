/* Aba "Artigos": o essencial de cada texto indicado na disciplina, organizado por sistema,
   e as 20 questões do "Simulado dos artigos". */

const ARTIGOS = [
  {
    id: "geral", titulo: "Quantos SIS de base nacional existem no Brasil?",
    ideia: "Não existe uma lista oficial única dos sistemas de informação em saúde nacionais. Um levantamento em documentos do Ministério da Saúde e pedidos pela Lei de Acesso à Informação encontrou <b>54 SIS de base nacional</b> funcionando entre 2010 e 2018, numa estrutura muito <b>fragmentada</b>.",
    pontos: [
      ["Por que ninguém sabia o número", "As fontes oficiais divergiam muito (37, 101, 190 ou até 667 “sistemas”), porque o Ministério não tem <b>definição única</b> de “sistema” e de “SIS”: umas listas contavam qualquer software instalado, outras só sistemas prioritários."],
      ["4 lógicas de funcionamento", "<b>Monitoramento de eventos</b> de saúde pública (14, ex.: SIM, SINASC, SINAN). <b>Controle de programas e/ou repasses federais</b> (26, o maior grupo, ex.: SIA, SIH, Sisvan, SI-PNI, SIAB). <b>Cadastramento</b> (2: CNES e CADSUS). <b>Apoio à informatização</b> de serviços, a “nova geração” (12, ex.: SISREG, e-SUS APS/SISAB)."],
      ["“Nova geração”", "Sistemas federais que <b>não servem a um programa vertical nem ao controle de repasses</b>: apoiam a gestão e o cuidado no município e na região. Indicam uma mudança na relação da União com estados e municípios."],
      ["Núcleos de TI e fragmentação", "Vários departamentos do Ministério têm <b>equipes de TI próprias, autônomas ao DATASUS</b>, que nem as acompanha. Vantagem: agilidade e proximidade com a área técnica. Riscos: <b>duplicidade de projetos, falta de padronização</b> e dificuldade de manter grandes sistemas. Resultado: dados redundantes, retrabalho e inconsistências."],
      ["Governança", "Houve avanços (política nacional de informação e informática, padrões de interoperabilidade, exigência de aprovação de novos SIS na Comissão Intergestores Tripartite), mas as normas são frágeis e a fragmentação persiste. A política de TI é pouco transparente, “uma caixa preta”, o que dificulta o <b>controle social</b>."],
      ["Conceito proposto", "SIS de base nacional é o que está aberto a receber dados de saúde de <b>qualquer região</b> do país numa <b>base única nacional sob custódia do Estado</b>. Ser obrigatório não é critério, pois vários são de uso facultativo."]
    ]
  },
  {
    id: "sim", titulo: "O SIM no apoio à gestão e ao planejamento",
    ideia: "Estudo de caso qualitativo em duas secretarias estaduais de saúde mostrou que o SIM é <b>essencial e fácil de usar</b>, mas a <b>qualidade dos dados</b> e a <b>falta de integração</b> com outros sistemas limitam o planejamento e levam a uma gestão <b>reativa</b>.",
    pontos: [
      ["Componentes de um SIS (modelo da OMS)", "<b>Entradas</b>: recursos (questões legais, planejamento, pessoas e instituições). <b>Processos</b>: indicadores, fontes de dados e gestão dos dados. <b>Saídas</b>: produto da informação, disseminação e uso."],
      ["Qualidade", "Indicador bom precisa de validade, confiabilidade, sensibilidade, especificidade, mensurabilidade, relevância e custo-efetividade. A qualidade do dado depende de <b>todo o processo</b>, da coleta à divulgação."],
      ["Relatórios", "O próprio SIM só gera relatórios <b>operacionais</b> (controle da digitação). As análises são feitas no <b>TabWin</b>, que cruza variáveis mas só trabalha <b>um sistema por vez</b>; o <b>TABNET</b> é aberto a qualquer cidadão."],
      ["Problemas encontrados", "<b>Causas mal definidas</b> (ex.: parada cardiorrespiratória), campos em branco, inconsistências (“gestante do sexo masculino”), preenchimento da DO e digitação por quem não tem formação em saúde."],
      ["Fragmentação → gestão reativa", "Cada setor trabalha “na sua caixinha”. Sem integração, o gestor só reage aos problemas, em vez de antecipá-los, e os planos de saúde ficam presos a descrições epidemiológicas."],
      ["Capacitação", "Treinamentos eram <b>pontuais</b> (o ideal é contínuo) e os servidores acumulavam suporte técnico aos municípios e análise de dados, sobrando pouco tempo para analisar."]
    ]
  },
  {
    id: "sih", titulo: "O SIH e seu uso na saúde coletiva",
    ideia: "Revisão de 76 trabalhos que usaram o SIH/SUS: apesar da <b>cobertura incompleta</b> e de dúvidas sobre a <b>confiabilidade</b>, os resultados foram coerentes com o conhecimento existente, o que reforça a importância do sistema para pesquisa, vigilância e avaliação.",
    pontos: [
      ["Origem e vantagens", "Nasce da <b>AIH</b>, instrumento de <b>pagamento</b> das internações SUS. Por isso seu uso esteve ligado ao repasse de recursos. Vantagens dos dados administrativos: <b>grande volume</b>, <b>pouco tempo</b> entre o fato e o registro e <b>nenhum custo adicional</b> de coleta."],
      ["Como foi usado", "Predominaram estudos que <b>descrevem a morbimortalidade hospitalar</b> e a assistência; depois, avaliação do desempenho dos hospitais; vigilância e validação de outros SIS; e poucos sobre a qualidade dos dados."],
      ["Confiabilidade", "Alta para idade, sexo, tempo de permanência, procedimento e óbito; menor para o <b>diagnóstico</b> (prontuário precário, codificação e fraudes para aumentar o pagamento). <b>Diagnóstico secundário muito sub-registrado</b>."],
      ["Na vigilância", "Complementa outros sistemas: ajuda a achar <b>mortes maternas</b> fora do SIM, <b>nascimentos</b> onde o SINASC é fraco e <b>casos não notificados</b> ao SINAN. Funciona melhor para doenças que quase sempre levam à internação."],
      ["Cobertura", "Só internações SUS (cerca de 75% do total no fim dos anos 1990, variando entre estados). Também reduzem a cobertura o <b>teto de AIH</b> e os <b>hospitais pagos por orçamento</b>, que tendem a sub-registrar."],
      ["Limitações", "Unidade é a <b>internação, não a pessoa</b> (reinternações contam várias vezes); poucos diagnósticos por internação; sem dados socioeconômicos; mudanças nas regras de pagamento mudam o que é registrado (ex.: teto de cesáreas pode levar a registrar cesárea como parto normal)."]
    ]
  },
  {
    id: "sia", titulo: "Dados de cirurgias no SIA e no SIH",
    ideia: "A produção cirúrgica do SUS tem <b>falhas de completude</b> no SIA e de <b>especificidade</b> no SIH. Sem dado de qualidade, fica difícil saber as necessidades de saúde, alocar recursos e organizar as Redes de Atenção à Saúde.",
    pontos: [
      ["Instrumentos", "No SIA, a <b>APAC</b> registra procedimentos de alto custo/alta complexidade e baseia o pagamento pela tabela Sigtap; os de baixa e média complexidade seguem pela produção da unidade. No SIH, a <b>AIH</b> é obrigatória e define o repasse ao hospital."],
      ["SIA: falta de diagnóstico", "Em 2023, <b>76,6% das cirurgias ambulatoriais não tinham CID-10</b>, porque o código não é obrigatório no SIA (na AIH é). Houve melhora em dez anos (de 96%), mas o problema é <b>desigual</b>: pior no Norte e Nordeste e em grupos como indígenas, e quase metade dos registros não tinha sexo, idade nem raça/cor."],
      ["SIH: pouca especificidade", "Todas as AIH têm CID-10, mas cerca de <b>1 em cada 10 cirurgias hospitalares</b> é registrada como “sequencial” ou “múltipla”, sem dizer quais procedimentos foram feitos, sobretudo em oncologia, ortopedia e neurocirurgia."],
      ["Classificações diferentes", "SIA e SIH usam CID-10 e Sigtap; a APS usa também a <b>CIAP-2</b>. No SIH a lesão vai como diagnóstico principal e a causa externa como secundário. Sem <b>identificador único</b> do usuário, não se acompanha a jornada do paciente na rede."],
      ["Causas e saídas", "O problema persiste por <b>falta de incentivos</b> para registrar bem. Recomendações: informatizar e padronizar registros, integrar APS, ambulatório e hospital, responsabilizar os entes pela qualidade, capacitar profissionais e fortalecer a cultura de uso de dados."]
    ]
  },
  {
    id: "sisab", titulo: "SISAB: subutilização, limites e potencialidades",
    ideia: "Revisão da literatura sobre o uso do SISAB: o sistema tem muitos dados da atenção primária, mas é usado <b>sobretudo para financiamento</b>. Falta usá-lo para planejar, monitorar e avaliar.",
    pontos: [
      ["Histórico", "SIAB (1998) com <b>dados consolidados</b> → estratégia e-SUS AB e <b>SISAB</b> (2013) com <b>dados individualizados</b>. O SISAB é a base nacional; <b>CDS</b> e <b>PEC</b> fazem a entrada dos dados; sistemas próprios ou de terceiros também enviam."],
      ["Uso", "Poucos estudos, a maioria sobre <b>informatização</b> e <b>financiamento</b> da APS (Informatiza APS, Previne Brasil). <b>Nenhum</b> mostrou uso pelos gestores nem análise de situação de saúde do território com o SISAB."],
      ["Limites", "Falta de <b>integração</b> (ex.: encaminhamentos não disponíveis para análise, o que impede avaliar a coordenação do cuidado); falta de <b>computador e internet</b>, sobretudo em áreas rurais remotas; <b>desconfiança na qualidade</b> e subnotificação; digitação por quem não atendeu; profissionais que acham a coleta “sem sentido”."],
      ["Potencialidades", "Mais confiável que o SIAB por ter dados individualizados. Integrado a outros SIS, acabaria com o <b>retrabalho</b> e seria a <b>única porta de entrada</b> de dados na APS."],
      ["Recomendações", "Política de <b>avaliação sistemática da qualidade</b> dos dados, da coleta à divulgação; suporte contínuo na implantação; <b>capacitação</b> de profissionais e gestores; devolver e divulgar os dados para as equipes."]
    ]
  },
  {
    id: "sisvan", titulo: "Sisvan: potencialidades e limitações",
    ideia: "O Sisvan é a principal ferramenta do SUS para acompanhar o <b>estado nutricional</b> e a <b>alimentação</b> de quem é atendido na atenção básica, e revela desigualdades em grupos pouco vistos pelos inquéritos.",
    pontos: [
      ["Base", "A vigilância nutricional é atribuição do SUS desde a Lei Orgânica da Saúde. O Sisvan existe desde os anos 1990 e pode ser combinado com inquéritos, chamadas nutricionais e pesquisas (conceito ampliado de vigilância alimentar)."],
      ["Cobertura", "Cresceu pela vinculação a <b>programas assistenciais</b> e às <b>condicionalidades do Bolsa Família</b>, levando populações vulneráveis à APS (<b>equidade</b>)."],
      ["Potencialidade", "Indicadores de grupos <b>sub-representados em inquéritos</b>: indígenas, quilombolas, ribeirinhos e outros povos e comunidades tradicionais, com grande diferença de baixo peso, baixa estatura e obesidade entre eles."],
      ["Limitações", "Cobertura baixa em locais de <b>difícil acesso</b> e desigual entre regiões; poucos registros de <b>marcadores de consumo alimentar</b>; e, principalmente, <b>pouco uso dos dados</b> no planejamento, na gestão e na avaliação das ações de nutrição."]
    ]
  }
];

/* t = sistema (mesmos ids de TEMAS); mesmas regras das demais questões */
/* t = sistema (mesmos ids de TEMAS). As questões aparecem nesta ordem no simulado,
   seguindo a ordem dos artigos da aba "Artigos". */
const QART = [
  /* 1. Quantos SIS de base nacional existem no Brasil? */
  { t: "geral", n: "b", tipo: "me",
    q: "Um levantamento sobre os Sistemas de Informação em Saúde (SIS) de base nacional em funcionamento no Brasil entre 2010 e 2018 identificou quantos sistemas?",
    o: ["4", "12", "54", "190", "667"], c: 2,
    e: "Foram identificados 54 SIS de base nacional. Números como 190 ou 667 apareciam em documentos oficiais que contavam qualquer software, e não só os sistemas de informação em saúde." },
  { t: "geral", n: "b", tipo: "me",
    q: "Documentos oficiais do Ministério da Saúde apresentavam números muito diferentes de sistemas em funcionamento. Por quê?",
    o: ["Porque os sistemas mudam de nome todo ano.", "Porque não havia uma definição única do que é “sistema” e “SIS” no Ministério da Saúde.", "Porque a lei proíbe divulgar a lista de sistemas.", "Porque os municípios criam seus próprios SIS nacionais.", "Porque o DATASUS foi extinto."], c: 1,
    e: "Sem uma definição única, cada documento contava uma coisa: uns incluíam qualquer programa instalado, outros só os sistemas prioritários." },
  { t: "geral", n: "b", tipo: "me",
    q: "Pela sua lógica de funcionamento, SIM, SINASC e SINAN fazem parte do grupo de sistemas de:",
    o: ["cadastramento de estabelecimentos.", "monitoramento de eventos relevantes para a saúde pública.", "controle de repasses a planos privados.", "apoio à regulação de leitos.", "faturamento hospitalar."], c: 1,
    e: "Óbitos, nascimentos e agravos são eventos de saúde pública monitorados continuamente. Os outros grupos são: controle de programas e repasses (o maior, com SIA, SIH, Sisvan), cadastramento (CNES, CADSUS) e apoio à informatização, a “nova geração” (SISREG, e-SUS APS)." },
  { t: "geral", n: "b", tipo: "ce",
    q: "A existência de muitos sistemas que não conversam entre si (fragmentação) gera registro do mesmo dado em vários lugares, retrabalho e risco de inconsistências.",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. A fragmentação dos SIS é o problema central: dados redundantes, retrabalho e dificuldade de enxergar o usuário de forma integral. A saída defendida é a interoperabilidade." },

  /* 2. O SIM no apoio à gestão e ao planejamento */
  { t: "sim", n: "b", tipo: "me",
    q: "Sobre a contribuição do SIM para a gestão e o planejamento do SUS nas secretarias estaduais, é correto afirmar:",
    o: ["O SIM não tem utilidade para a gestão.", "O SIM é considerado fundamental para planejar e gerir, mas tem limitações de qualidade dos dados e de integração com outros sistemas.", "O SIM é integrado a todos os outros SIS.", "O SIM só é usado pelo Ministério da Saúde.", "O SIM foi substituído pelo SIH."], c: 1,
    e: "Os gestores consideram o SIM um pilar do planejamento (é preciso saber do que a população morre), mas a qualidade dos dados e o isolamento do sistema limitam seu uso." },
  { t: "sim", n: "b", tipo: "me",
    q: "Qual ferramenta do DATASUS permite que qualquer cidadão consulte dados de mortalidade pela internet?",
    o: ["TABNET", "AIH", "PEC", "APAC", "CDS"], c: 0,
    e: "O TABNET é o tabulador on-line aberto a todos. O TabWin, usado no computador, permite análises mais elaboradas, mas trabalha com um sistema de cada vez." },
  { t: "sim", n: "b", tipo: "me",
    q: "Registrar “parada cardiorrespiratória” como causa da morte na Declaração de Óbito é um exemplo de:",
    o: ["causa básica bem definida.", "causa mal definida, que piora a qualidade da informação do SIM.", "causa externa.", "doença de notificação compulsória.", "erro de cadastro do estabelecimento."], c: 1,
    e: "Parada cardiorrespiratória é consequência, não causa. Causas mal definidas, campos em branco e inconsistências (como “gestante do sexo masculino”) são os principais problemas de qualidade do SIM." },
  { t: "sim", n: "b", tipo: "ce",
    q: "A integração do SIM com os demais sistemas de informação já está consolidada, o que permite aos gestores uma gestão preventiva e antecipada dos problemas de saúde.",
    o: ["Certo", "Errado"], c: 1,
    e: "Errado. O SIM não conversa com outros sistemas (cada um “na sua caixinha”), e isso leva a uma gestão reativa: o gestor reage aos problemas em vez de se antecipar." },

  /* 3. O SIH e seu uso na saúde coletiva */
  { t: "sih", n: "b", tipo: "me",
    q: "O SIH/SUS tem origem em qual documento?",
    o: ["Declaração de Óbito (DO)", "Autorização de Internação Hospitalar (AIH)", "Declaração de Nascido Vivo (DN)", "Boletim de Produção Ambulatorial (BPA)", "Ficha de notificação"], c: 1,
    e: "O SIH nasce da AIH, que serve para pagar as internações SUS em hospitais públicos e conveniados. Por isso seu uso sempre esteve ligado ao repasse de recursos." },
  { t: "sih", n: "b", tipo: "me",
    q: "Qual é uma vantagem dos dados do SIH/SUS para pesquisas e para a gestão?",
    o: ["Trazem dados socioeconômicos completos dos pacientes.", "Oferecem grande volume de informações, com pouco tempo entre a internação e o registro e sem custo adicional de coleta.", "Acompanham o mesmo paciente ao longo de toda a vida.", "Incluem as internações de planos de saúde.", "Têm diagnóstico sempre perfeito."], c: 1,
    e: "Por serem dados administrativos produzidos na rotina, são abundantes, rápidos e gratuitos. Isso explica por que o SIH é tão usado na saúde coletiva." },
  { t: "sih", n: "b", tipo: "ce",
    q: "O SIH/SUS registra todas as internações hospitalares do país, inclusive as pagas por planos de saúde.",
    o: ["Certo", "Errado"], c: 1,
    e: "Errado. O SIH só registra as internações pagas pelo SUS, por isso sua cobertura é incompleta e varia entre estados." },
  { t: "sih", n: "b", tipo: "me",
    q: "Uma limitação importante do SIH/SUS é que:",
    o: ["a unidade de registro é a internação, e não o paciente: quem é internado várias vezes é contado várias vezes.", "não registra idade nem sexo.", "não usa a CID-10.", "só registra óbitos.", "não tem dados do hospital."], c: 0,
    e: "Como cada AIH é uma internação, reinternações podem superestimar um problema. Outras limitações: só internações SUS, diagnóstico menos confiável e falta de dados sociais." },

  /* 4. Dados de cirurgias no SIA e no SIH */
  { t: "sia", n: "b", tipo: "me",
    q: "Em 2023, que parte das cirurgias ambulatoriais registradas no SIA não tinha diagnóstico (CID-10) informado?",
    o: ["Quase nenhuma (menos de 5%)", "Cerca de 10%", "Cerca de metade", "Mais de três quartos (76,6%)", "Todas (100%)"], c: 3,
    e: "76,6% das cirurgias ambulatoriais estavam sem CID-10, porque o código não é obrigatório em boa parte dos registros do SIA. Sem diagnóstico, não se sabe para quem e por que a cirurgia foi feita." },
  { t: "sia", n: "b", tipo: "me",
    q: "No SIA, qual instrumento registra os procedimentos de alto custo/alta complexidade e serve de base para o pagamento?",
    o: ["AIH", "APAC", "DO", "DN", "CIAP-2"], c: 1,
    e: "A APAC (Autorização de Procedimentos de Alta Complexidade/Alto Custo) é do SIA. A AIH é do SIH; DO e DN são do SIM e do SINASC; a CIAP-2 é uma classificação da atenção primária." },
  { t: "sia", n: "b", tipo: "ce",
    q: "Diferente do que acontece no SIA, na AIH do SIH o preenchimento do diagnóstico principal pela CID-10 é obrigatório.",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. Por isso todas as internações têm CID-10. O problema do SIH é outro: cirurgias registradas de forma pouco específica, como “múltiplas” ou “sequenciais”." },

  /* 5. SISAB: subutilização, limites e potencialidades */
  { t: "sisab", n: "b", tipo: "me",
    q: "Qual a principal diferença entre o antigo SIAB e o SISAB?",
    o: ["O SIAB tinha dados individualizados e o SISAB tem só totais.", "O SIAB trabalhava com dados consolidados e o SISAB trabalha com dados individualizados por pessoa.", "O SISAB registra apenas internações.", "O SIAB é mais recente que o SISAB.", "Não há diferença."], c: 1,
    e: "O SIAB (1998) só tinha totais por equipe. O SISAB (2013), alimentado pela estratégia e-SUS AB (CDS e PEC), registra cada pessoa, o que o torna mais confiável." },
  { t: "sisab", n: "b", tipo: "me",
    q: "Para que os dados do SISAB têm sido mais usados?",
    o: ["Para planejamento local feito pelos gestores.", "Para o financiamento e a adesão a programas da atenção primária, ficando o sistema subutilizado para planejar e decidir.", "Para notificar doenças.", "Para pagar internações.", "Para o registro de óbitos."], c: 1,
    e: "O SISAB tem muitos dados, mas é usado sobretudo para financiamento (ex.: Previne Brasil). Esse é o sentido de “subutilização”." },
  { t: "sisab", n: "b", tipo: "ce",
    q: "A falta de computadores e de acesso à internet, principalmente em áreas rurais remotas, é uma das limitações para o uso do SISAB.",
    o: ["Certo", "Errado"], c: 0,
    e: "Certo. Também limitam o SISAB a falta de integração com outros sistemas, a desconfiança na qualidade dos dados e a falta de capacitação." },

  /* 6. Sisvan: potencialidades e limitações */
  { t: "sisvan", n: "b", tipo: "me",
    q: "O Sisvan monitora:",
    o: ["os óbitos por desnutrição.", "o estado nutricional e a alimentação da população atendida na atenção básica.", "as internações por obesidade.", "os fatores de risco por telefone.", "os estabelecimentos que vendem alimentos."], c: 1,
    e: "O Sisvan reúne dados de peso, altura e consumo alimentar de quem é atendido na atenção básica. Sua cobertura cresceu com o Bolsa Família, e ele mostra a situação de grupos vulneráveis, como indígenas e comunidades tradicionais." },
  { t: "sisvan", n: "b", tipo: "ce",
    q: "A cobertura do Sisvan já é completa e igual em todas as regiões do país.",
    o: ["Certo", "Errado"], c: 1,
    e: "Errado. A cobertura ainda é baixa em locais de difícil acesso e desigual entre regiões. Outro desafio é usar os dados para planejar e avaliar as ações de nutrição." }
];
