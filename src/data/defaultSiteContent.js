import { CATEGORIES, PRODUCTS, PRODUCT_IMAGES, CONTACT_INFO, LOGO_MAIN, LOGO_WIDE } from './products';

export const defaultSiteContent = {
  // Configurações de Contato & Conversão
  contact: {
    phoneRaw: CONTACT_INFO.phoneRaw,
    phoneFormatted: CONTACT_INFO.phoneFormatted,
    email: CONTACT_INFO.email,
    defaultMessage: CONTACT_INFO.defaultWhatsAppMessage
  },

  // Logos do Site
  branding: {
    logoMain: LOGO_MAIN,
    logoWide: LOGO_WIDE
  },

  // Seção Hero
  hero: {
    eyebrow: 'Distribuidores e representante oficial · Recife e região',
    titlePart1: 'Pisos e tapetes que ',
    titleHighlight1: 'protegem',
    titlePart2: ', ',
    titleHighlight2: 'valorizam',
    titleEnd: ' e duram',
    subtitle:
      'Soluções para empresas, condomínios, academias, escolas e comércios. Personalizamos com a sua marca e indicamos o produto certo para cada ambiente.',
    slogan: '— A Escolha que fica! —',
    ctaWhatsapp: 'Falar no WhatsApp',
    ctaCatalog: 'Ver catálogo'
  },

  // Seção Quem Somos
  about: {
    eyebrow: 'Quem somos',
    titlePart1: 'Distribuidores e representante oficial da ',
    titleHighlight: 'maior indústria de tapetes',
    titleEnd: ' da América Latina',
    text:
      'A Nexvia é distribuidora e representante oficial Kapazi Cooperkap, a maior indústria de tapetes da América Latina, atuando em Recife e em toda a região metropolitana.',
    cards: [
      {
        icon: 'Award',
        title: 'Distribuidores e representante oficial',
        text: 'Distribuidores e representante oficial Kapazi Cooperkap, a maior indústria de tapetes da América Latina.'
      },
      {
        icon: 'MapPin',
        title: 'Recife e região metropolitana',
        text: 'Atuação em Recife e em toda a região metropolitana.'
      },
      {
        icon: 'Handshake',
        title: 'Atendimento próximo',
        text: 'Orientação direta para escolher o produto certo para o seu espaço.'
      }
    ]
  },

  // Seção de Categorias
  categories: CATEGORIES,

  // Catálogo com os 30 produtos completos
  products: PRODUCTS.map((p) => ({
    ...p,
    image: PRODUCT_IMAGES[p.slug] || '/assets/cleankap-BzrHMsYl.webp'
  })),

  // Seção Por que a Nexvia (Diferenciais)
  differentials: {
    eyebrow: 'Por que a Nexvia',
    titlePart1: 'Qualidade que ',
    titleHighlight: 'fica',
    cards: [
      {
        icon: 'Palette',
        title: 'Personalização com sua marca',
        text: 'Tapetes com logo e cores da sua empresa, com impressão de alta definição em até 24 cores.'
      },
      {
        icon: 'Award',
        title: 'Garantia de fábrica',
        text: 'Produtos Kapazi Cooperkap com garantia de 3 meses a 10 anos, conforme a linha.'
      },
      {
        icon: 'Package',
        title: 'Linha nacional e importada',
        text: 'Portfólio completo para equilibrar desempenho, estética e investimento.'
      },
      {
        icon: 'Handshake',
        title: 'Atendimento consultivo',
        text: 'Analisamos o ambiente e o fluxo de pessoas para indicar a solução certa.'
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
    title: 'Atendimento exclusivo para CNPJ',
    text: 'Valores exclusivos para faturamento em pessoa jurídica (CNPJ).'
  },

  // Rodapé
  footer: {
    slogan: 'A Escolha que fica!',
    copyright:
      'Nexvia – Kapazi Cooperkap. Distribuidores e representante oficial · Recife e região metropolitana.'
  }
};
