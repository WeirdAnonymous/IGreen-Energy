export const connections = [
  {
    id: "green",
    name: "Green",
    category: "Energia por assinatura",
    description: "Pague menos na conta de luz, sem instalar placas e sem obras.",
    tag: "Sem instalação",
    intro:
      "Fazendas solares produzem energia que se transforma em créditos para a sua unidade consumidora. A energia continua chegando pela mesma rede e pela mesma distribuidora. Você não compra nem instala equipamentos.",
    facts: [
      "Para residências, comércios e indústrias de baixa tensão. O consumo mínimo varia por distribuidora e tipo de ligação.",
      "Referências de desconto: 8% ou 10% de 100 a 999 kWh; acima de 1.000 kWh, 8%, 10%, 12% ou 14%. O percentual da sua proposta é o que vale.",
      "Você continua pagando à distribuidora o custo de disponibilidade, impostos e eventual consumo excedente.",
      "Na maioria das regiões há dois boletos. Os créditos podem levar até 120 dias para começar, conforme a distribuidora.",
      "Contas Residencial Baixa Renda não são aceitas. Ao cancelar, créditos gerados e não consumidos podem formar um saldo a pagar.",
    ],
    comparison: {
      audience:
        "Residências, comércios e indústrias de baixa tensão, conforme consumo e distribuidora.",
      installation: "Não instala placas nem exige obras no imóvel.",
      payment:
        "Créditos com o desconto da proposta; custo mínimo, impostos e excedentes continuam na distribuidora.",
      ownership: "Não envolve compra ou propriedade de uma usina no imóvel.",
      attention:
        "Baixa Renda não é aceita; créditos podem levar até 120 dias e o cancelamento pode gerar saldo a pagar.",
    },
    steps: [
      "Envie uma fatura recente e os dados do titular no cadastro oficial.",
      "A equipe verifica a disponibilidade e valida os seus dados.",
      "Assine o contrato digital e aguarde a injeção dos créditos.",
    ],
  },
  {
    id: "solar",
    name: "Solar",
    category: "Sua usina, sem entrada",
    description: "Tenha uma usina no seu imóvel, com mensalidade e sem entrada.",
    tag: "Sem entrada",
    intro:
      "Um fundo de investimento financia a usina no seu imóvel. Você paga uma mensalidade ao fundo durante o contrato e, ao final, a usina passa a ser sua, sem custo de transferência.",
    facts: [
      "Contratação em CPF, sujeita à análise de crédito do fundo. Atende uma única unidade consumidora.",
      "Geração de 300 a 3.500 kWh. Apartamentos, edifícios e Grupo A não são atendidos.",
      "Contratos de 6, 8, 10 ou 12 anos, conforme o perfil aprovado. A mensalidade tem reajuste anual pelo IPCA.",
      "A mensalidade começa após a troca do medidor e o primeiro ciclo de energização. As taxas da distribuidora continuam.",
      "Instalação estimada em até 100 dias após a assinatura. Adequações do imóvel ficam a cargo do cliente.",
      "Não há cancelamento simples: é necessário cumprir o prazo ou antecipar todos os valores do contrato.",
    ],
    comparison: {
      audience:
        "Pessoas físicas aprovadas pelo fundo, com geração de 300 a 3.500 kWh e uma unidade consumidora.",
      installation:
        "Uma usina é instalada no imóvel com financiamento do fundo, após análises e homologação.",
      payment:
        "Mensalidade durante 6, 8, 10 ou 12 anos, com reajuste anual pelo IPCA e taxas da distribuidora.",
      ownership: "A usina passa ao cliente ao final do contrato, sem custo de transferência.",
      attention:
        "Não atende apartamentos nem Grupo A; não há cancelamento simples e adequações ficam por conta do cliente.",
    },
    steps: [
      "Gere uma proposta com CPF e fatura de energia.",
      "Passe pela análise de crédito e pela análise técnica.",
      "Assine o contrato e acompanhe instalação, homologação e energização.",
    ],
  },
  {
    id: "placas",
    name: "Placas",
    category: "Usina solar própria",
    description: "Compre seu sistema completo e gere a sua própria energia.",
    tag: "Seu patrimônio",
    intro:
      "Você compra uma usina solar completa, incluindo módulos, inversor, estrutura e instalação. É dono do sistema desde o primeiro dia, com pagamento à vista, no cartão ou financiado.",
    facts: [
      "Disponível para pessoa física e jurídica, com projeto dimensionado ao consumo e análise técnica.",
      "Não há venda de equipamentos avulsos nem instalação de equipamentos comprados de terceiros.",
      "O sistema padrão é conectado à rede e não inclui bateria. Projetos híbridos são orçados à parte.",
      "Disponibilidade, iluminação pública, Fio B, impostos e consumo excedente continuam na conta. A conta não zera.",
      "Créditos podem ser compensados em unidades da mesma titularidade, estado e distribuidora, mediante aprovação.",
      "Prazos e retorno são estimativas, não garantias. Adequações e manutenção são responsabilidade do cliente.",
    ],
    comparison: {
      audience:
        "Pessoas físicas e jurídicas, com projeto dimensionado ao consumo e análise técnica.",
      installation:
        "Sistema completo instalado no imóvel, com módulos, inversor, estrutura e mão de obra.",
      payment: "Compra à vista, no cartão ou financiada, conforme a proposta.",
      ownership: "O cliente é dono do sistema desde o primeiro dia.",
      attention:
        "A conta não zera; bateria não faz parte do sistema padrão e manutenção e adequações são do cliente.",
    },
    steps: [
      "Informe endereço, estrutura, distribuidora e média de consumo.",
      "Escolha o pagamento e envie fotos para avaliação da engenharia.",
      "Assine o contrato, receba o kit e acompanhe instalação e homologação.",
    ],
  },
  {
    id: "livre",
    name: "Livre",
    category: "Mercado Livre de Energia",
    description: "Mais liberdade na compra de energia para a sua empresa.",
    tag: "Para Grupo A",
    intro:
      "Empresas de média e alta tensão podem escolher de quem comprar energia. A distribuidora continua responsável pela rede e pela entrega da energia.",
    facts: [
      "Para clientes Grupo A, com transformador próprio e demanda contratada.",
      "Baixa tensão não é atendida pelo Mercado Livre nas regras deste guia. Para esse perfil, conheça a Conexão Green.",
      "Clientes B Optante precisam avaliar a mudança para Grupo A e a cobrança de demanda antes de migrar.",
      "Não há percentual padrão de economia. A oportunidade depende da análise da fatura e do consumo.",
    ],
    comparison: {
      audience:
        "Empresas Grupo A, de média ou alta tensão, com transformador próprio e demanda contratada.",
      installation:
        "Não instala usina; envolve análise e migração para escolher o fornecedor de energia.",
      payment:
        "Condições definidas pela análise de consumo, demanda, tarifas e proposta comercial.",
      ownership: "Não envolve propriedade de usina; a distribuidora continua operando a rede.",
      attention:
        "Baixa tensão não é atendida neste guia; B Optante precisa avaliar demanda e mudança de grupo.",
    },
    steps: [
      "Envie uma fatura recente da empresa.",
      "A equipe analisa consumo, demanda e tarifas.",
      "Avalie a proposta e conclua o cadastro com apoio da iGreen.",
    ],
  },
  {
    id: "mob",
    name: "Mob",
    category: "Mobilidade elétrica",
    description: "Encontre pontos de recarga para seu carro elétrico ou híbrido plug-in compatível.",
    tag: "Mobilidade elétrica",
    intro:
      "A rede iGreen MOB atende motoristas de carros elétricos e híbridos plug-in compatíveis. Pelo aplicativo iGreen Club, você consulta os pontos disponíveis e utiliza a recarga pagando por kWh.",
    facts: [
      "Motoristas usam o iGreen Club e pagam por kWh, com preço padronizado por cidade.",
      "A potência real de recarga depende do veículo, cabo, temperatura e nível da bateria.",
      "Antes de iniciar, confira no aplicativo a disponibilidade do ponto, a compatibilidade do conector e o preço por kWh.",
    ],
    comparison: {
      audience:
        "Motoristas de carros elétricos e híbridos plug-in compatíveis.",
      installation:
        "O motorista localiza um ponto no aplicativo iGreen Club, confere a compatibilidade e segue as instruções para recarregar.",
      payment: "Cobrança por kWh utilizado, com preço padronizado por cidade e consultável no aplicativo.",
      ownership:
        "Não é necessário comprar um carregador para utilizar a rede pública de recarga.",
      attention:
        "A compatibilidade do conector e a potência efetiva dependem do veículo e do equipamento. Consulte o aplicativo antes de iniciar.",
    },
    steps: [
      "Abra o aplicativo iGreen Club e consulte os pontos de recarga disponíveis.",
      "Confira o conector, a disponibilidade e o preço por kWh informado para a cidade.",
      "Siga as orientações do aplicativo e do equipamento para iniciar a recarga.",
    ],
  },
  {
    id: "seguros",
    name: "Seguros",
    category: "Proteção por assinatura",
    description: "Proteja seu carro ou moto com um seguro de pagamento mensal.",
    tag: "Pagamento mensal",
    intro:
      "O iGreen Auto Mensal é um seguro por assinatura, vendido pela iGreen Seguros como representante da BP Seguradora. A renovação é mensal e não há fidelidade.",
    facts: [
      "Basic tem foco em roubo e furto total. Parcial cobre danos materiais, mas não roubo e furto. Premium tem coberturas mais completas.",
      "O pagamento não ativa sozinho a cobertura: é necessário vistoria aprovada e status Ativo.",
      "As coberturas, franquias e opcionais seguem a apólice. A BP analisa sinistros e indenizações.",
      "Boleto em aberto pode suspender a cobertura. Parar de pagar não equivale a cancelar.",
      "O cancelamento deve ser solicitado; a cobertura termina na data do pedido e não há estorno proporcional de dias não usados.",
    ],
    comparison: {
      audience: "Proprietários de carro ou moto que buscam seguro com renovação mensal.",
      installation:
        "Não se aplica; a contratação exige dados do veículo, pagamento e vistoria aprovada.",
      payment:
        "Mensalidade, sem fidelidade, com coberturas, franquias e opcionais definidos na apólice.",
      ownership: "Não se aplica; é uma proteção para o veículo, não a compra de um equipamento.",
      attention:
        "Pagamento não ativa sozinho: exige vistoria e status Ativo; cancelamento deve ser solicitado.",
    },
    steps: [
      "Informe os dados reais do veículo e escolha o plano.",
      "Pague a primeira mensalidade e conclua a vistoria.",
      "Confirme o status Ativo antes de considerar o veículo segurado.",
    ],
  },
  {
    id: "telecom",
    name: "Telecom",
    category: "Conectividade",
    description: "Um novo plano de celular, mantendo o número que já é seu.",
    tag: "Com portabilidade",
    intro:
      "A operadora móvel virtual da iGreen utiliza infraestrutura de operadoras do país. Há chip físico, eSIM e opções internacionais, conforme cobertura e compatibilidade.",
    facts: [
      "Com portabilidade: Start 11 GB, Mega 15 GB, Giga 20 GB, Ultra 28 GB e Infinity 50 GB.",
      "Com número novo: Start 6 GB, Mega 10 GB, Giga 15 GB, Ultra 23 GB e Infinity 45 GB.",
      "Os preços mensais variam com campanhas e devem ser confirmados nos canais oficiais.",
      "eSIM exige aparelho compatível. Verifique a cobertura na sua região antes de contratar.",
      "Planos internacionais e o Plano Família têm regras próprias, explicadas nas condições abaixo.",
    ],
    comparison: {
      audience:
        "Pessoas que querem um plano de celular com número novo ou portabilidade do número atual.",
      installation: "Usa chip físico ou eSIM compatível, conforme cobertura e aparelho.",
      payment: "Planos mensais; preços e campanhas devem ser confirmados nos canais oficiais.",
      ownership: "Não se aplica; é um serviço de conectividade móvel.",
      attention:
        "Confira cobertura, compatibilidade do eSIM e regras específicas de planos internacionais e Família.",
    },
    steps: [
      "Escolha a quantidade de internet para o seu uso.",
      "Cadastre-se e escolha chip físico ou eSIM compatível.",
      "Conclua a portabilidade, se desejar, e acompanhe no iGreen Club.",
    ],
  },
  {
    id: "aqua",
    name: "Aqua",
    category: "Economia de água",
    description: "Pague só pela água que usa, com um bloqueador de ar depois do hidrômetro.",
    tag: "Casas e comércios",
    intro:
      "O iGreen Aqua é um bloqueador de ar instalado depois do hidrômetro. Ele restringe a passagem do ar que pode fazer o hidrômetro registrar um volume maior. A economia pode chegar a até 30% na conta de água, mas varia conforme a rede, a regulagem e o consumo; não há percentual mínimo garantido.",
    facts: [
      "Restringe a passagem de ar que pode influenciar a medição de água e, consequentemente, a cobrança de esgoto.",
      "Economia de até 30% na conta de água. O resultado depende da incidência de ar, das condições da rede, da regulagem e do perfil de consumo. Não há percentual mínimo garantido.",
      "Também regula a pressão, amortece golpes de aríete e impede o retorno da água.",
      "Para casas e comércios com hidrômetro mecânico. Não funciona em apartamento; a iGreen está preparando uma solução para condomínios.",
      "Vida útil estimada de 5 anos e garantia de 1 ano contra defeitos de fabricação. Funcionamento mecânico, sem energia elétrica e sem manutenção preventiva.",
      "Valor de venda: R$ 150,00 por unidade.",
    ],
    comparison: {
      audience:
        "Casas e comércios com hidrômetro mecânico, como restaurantes, hotéis, lavanderias, lava-rápidos, academias, escolas e pequenas indústrias.",
      installation:
        "Bloqueador de ar instalado depois do hidrômetro. Em conexões compatíveis, basta rosquear; em outros casos pode ser preciso um encanador.",
      payment:
        "Compra do equipamento por R$ 150,00 por unidade.",
      ownership: "O equipamento fica com o cliente; vida útil estimada de 5 anos e garantia de 1 ano.",
      attention:
        "Não funciona em apartamento nem com hidrômetro digital ou ultrassônico; a economia de até 30% não é garantida.",
    },
    steps: [
      "Confirme com o atendimento se o seu imóvel é uma casa ou comércio com hidrômetro mecânico.",
      "Instale o iGreen Aqua logo depois do hidrômetro, sem violar os lacres.",
      "Regule com uma chave de fenda comum e acompanhe a sua conta de água.",
    ],
  },

  {
    id: "club",
    name: "iGreen Club",
    category: "Aplicativo e benefícios",
    description: "Acompanhe seus serviços iGreen e aproveite descontos; conheça também o Club+ com Telemedicina.",
    tag: "App gratuito e upgrade opcional",
    intro:
      "O iGreen Club é o aplicativo do cliente iGreen. A versão gratuita reúne descontos em milhares de marcas e permite acompanhar serviços contratados, boletos e suporte, conforme cada Conexão. Quem quiser atendimento de saúde online pode conhecer o Club+, uma modalidade paga que acrescenta a Telemedicina.",
    facts: [
      "iGreen Club é gratuito e oferece acesso a descontos em mais de 30 mil marcas, incluindo opções de saúde, farmácias e laboratórios.",
      "No aplicativo, o cliente também pode acompanhar serviços, boletos e suporte, conforme a Conexão contratada.",
      "Club+ inclui os benefícios do Club e acrescenta Telemedicina, com pronto atendimento 24 horas e consultas com agendamento.",
      "Planos informados no guia: Club+ individual por R$ 19,90/mês; Duo para 2 pessoas por R$ 29,90/mês; Total para titular, cônjuge e filhos menores de 18 anos por R$ 49,90/mês.",
      "A Telemedicina não é plano de saúde, não cobre exames, internações nem consultas presenciais e não substitui atendimento de emergência.",
    ],
    comparison: {
      audience: "Clientes que querem reunir os serviços iGreen e aproveitar descontos; o Club+ é para quem também deseja Telemedicina.",
      installation: "Basta acessar o aplicativo iGreen Club. A disponibilidade de recursos depende do plano contratado.",
      payment: "O aplicativo Club é gratuito. Club+ é opcional e tem mensalidade conforme a modalidade escolhida.",
      ownership: "É um aplicativo e serviço de benefícios, não a compra de um equipamento.",
      attention: "Descontos dependem do parceiro, produto e região. Telemedicina não é plano de saúde nem serviço de emergência.",
    },
    steps: [
      "Acesse o aplicativo iGreen Club e consulte os benefícios disponíveis.",
      "Use a área do aplicativo para acompanhar os serviços iGreen contratados, boletos e suporte, conforme a sua Conexão.",
      "Se desejar Telemedicina, confira as modalidades Club+ e as condições antes de contratar.",
    ],
  },
] as const;
export type ConnectionId = (typeof connections)[number]["id"];
// Vídeo institucional da iGreen (aparece na tela inicial)
export const presentationVideoId = "88q9CjmxCOc";
export const disclaimer =
  "Material informativo baseado nos guias para clientes. Valores, prazos e condições variam por região e perfil. Prevalecem a proposta e o contrato. Economia, retorno e resultados não são garantidos.";
export const greenRegistrationUrl: string | null =
  "https://green.igreenenergy.com.br/autoconexao/?id=106969&desc=max";
export function recommend(goal: string): ConnectionId[] {
  switch (goal) {
    case "save":
      return ["green"];
    case "own":
      return ["solar", "placas"];
    case "business":
      return ["livre"];
    case "car":
      return ["mob"];
    case "protect":
      return ["seguros"];
    case "phone":
      return ["telecom"];
    case "water":
      return ["aqua"];
    case "benefits":
      return ["club"];
    default:
      return [];
  }
}
