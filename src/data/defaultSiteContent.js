import { CATEGORIES, PRODUCTS, PRODUCT_IMAGES, CONTACT_INFO, LOGO_MAIN, LOGO_WIDE } from './products';

export const defaultSiteContent = {
  // Configurações de Contato & Conversão
  contact: {
    phoneRaw: CONTACT_INFO.phoneRaw,
    phoneFormatted: CONTACT_INFO.phoneFormatted,
    email: CONTACT_INFO.email,
    cnpj: CONTACT_INFO.cnpj,
    website: CONTACT_INFO.website,
    defaultMessage: CONTACT_INFO.defaultWhatsAppMessage
  },

  // Logos do Site
  branding: {
    logoMain: LOGO_MAIN,
    logoWide: LOGO_WIDE
  },

  // Seção Hero
  hero: {
    eyebrow: 'Distribuidores e representantes comerciais · Recife, RMR e Pernambuco',
    titlePart1: 'Pisos e tapetes que ',
    titleHighlight1: 'protegem',
    titlePart2: ', ',
    titleHighlight2: 'valorizam',
    titleEnd: ' e duram',
    subtitle:
      'Soluções em tapetes, capachos personalizados, pisos e revestimentos para empresas, instituições e residências em todo o estado de Pernambuco.',
    slogan: '— A Escolha que fica! —',
    ctaWhatsapp: 'Falar no WhatsApp',
    ctaCatalog: 'Ver catálogo'
  },

  // Seção Quem Somos (Apresentação Institucional + Princípios e Relacionamentos)
  about: {
    eyebrow: 'Apresentação Institucional · Quem somos',
    titlePart1: 'Distribuidores e representantes oficiais ',
    titleHighlight: 'Kapazi Cooperkap',
    titleEnd: ' em Pernambuco',
    text:
      'Somos distribuidores e representantes comerciais da Kapazi Cooperkap, com atuação em Recife, Região Metropolitana e em todo o estado de Pernambuco. Oferecemos soluções em tapetes, capachos personalizados, pisos e revestimentos para empresas, instituições e residências.',
    cards: [
      {
        icon: 'Award',
        title: 'Nossa Missão',
        text: 'Oferecer soluções que transformem ambientes, promovendo segurança, conforto, funcionalidade e valorização dos espaços, por meio de um atendimento consultivo e personalizado.'
      },
      {
        icon: 'MapPin',
        title: 'Nossa Visão',
        text: 'Ser reconhecida como referência em soluções para ambientes em Pernambuco, pela excelência no atendimento, qualidade dos produtos e construção de parcerias duradouras.'
      },
      {
        icon: 'Handshake',
        title: 'Nosso Propósito',
        text: 'Transformar ambientes e construir conexões que gerem valor para pessoas e negócios.'
      }
    ],
    valuesTitle: 'Nossos Valores',
    values: [
      'Fé e propósito: princípios cristãos que orientam nossa conduta.',
      'Ética, integridade e transparência.',
      'Respeito e compromisso com o cliente.',
      'Excelência no atendimento.',
      'Qualidade e inovação.',
      'Responsabilidade nas relações comerciais.',
      'Aprendizado e crescimento compartilhado.'
    ],
    commitmentTitle: 'Nosso Compromisso',
    commitmentText:
      'Construir relacionamentos de confiança, nos quais clientes e parceiros possam crescer, evoluir e alcançar novos resultados.',
    commitmentTagline: 'Conexões que transformam espaços.'
  },

  // Seção de Categorias (6 linhas oficiais)
  categories: CATEGORIES,

  // Catálogo com as 31 soluções completas
  products: PRODUCTS.map((p) => ({
    ...p,
    image: PRODUCT_IMAGES[p.slug] || '/assets/cleankap-BzrHMsYl.webp'
  })),

  // Seção Por que a Nexvia (Diferenciais oficiais do portfólio)
  differentials: {
    eyebrow: 'Por que a Nexvia',
    titlePart1: 'Nossos ',
    titleHighlight: 'diferenciais',
    cards: [
      {
        icon: 'Palette',
        title: 'Atendimento consultivo e personalizado',
        text: 'Atendimento consultivo e soluções personalizadas para cada ambiente, com opções exclusivas com a sua marca.'
      },
      {
        icon: 'Award',
        title: 'Direto da indústria',
        text: 'Produtos originais Kapazi Cooperkap, direto da indústria, com garantia de fábrica de até 10 anos.'
      },
      {
        icon: 'MapPin',
        title: 'Recife, RMR e Pernambuco',
        text: 'Atendimento ágil em Recife, Região Metropolitana e em todo o estado de Pernambuco.'
      },
      {
        icon: 'Handshake',
        title: 'Do orçamento ao pós-venda',
        text: 'Acompanhamento comercial dedicado em todas as etapas, do orçamento ao pós-venda.'
      }
    ]
  },

  // Seção de Prazos
  deadlines: {
    eyebrow: 'Prazos',
    titlePart1: 'Do pedido à ',
    titleHighlight: 'sua porta',
    steps: [
      {
        icon: 'Palette',
        value: '5',
        unit: 'dias úteis',
        title: 'Personalizados',
        text: 'Após aprovação do layout e confirmação do pagamento.'
      },
      {
        icon: 'Package',
        value: '2 a 5',
        unit: 'dias úteis',
        title: 'Produtos acabados',
        text: 'Prazo de separação e expedição dos itens de linha.'
      },
      {
        icon: 'Truck',
        value: '2 a 10',
        unit: 'dias úteis',
        title: 'Entrega',
        text: 'Varia conforme a região de destino.'
      }
    ]
  },

  // Aviso CNPJ
  cnpj: {
    title: 'Atendimento corporativo e faturamento CNPJ',
    text: 'Condições e valores exclusivos para empresas, condomínios e instituições com faturamento em pessoa jurídica (CNPJ: 70.397.458/0001-01).'
  },

  // Rodapé
  footer: {
    slogan: 'A Escolha que fica!',
    copyright:
      'Nexvia – Kapazi Cooperkap. Distribuidores e representantes comerciais · Recife, Região Metropolitana e Pernambuco.'
  }
};
