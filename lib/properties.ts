export interface PropertyItem {
  slug: string;
  id: string;
  category: 'terreno' | 'vivenda';
  categoryLabel: string;
  locationGroup: string;
  title: string;
  shortTitle: string;
  headline: string;
  location: string;
  locationDetail: string;
  priceDisplay: string;
  priceUnit: string;
  priceNote: string;
  priceNumeric: number;
  currency: string;
  negotiable: boolean;
  areaDisplay: string;
  imageEnhanced: string;
  imageOriginal: string;
  imageAlt: string;
  summary: string;
  descriptionParagraphs: string[];
  highlights: string[];
  specs: Array<{ label: string; value: string }>;
  seoTitle: string;
  seoDescription: string;
  imageHonestyNote: string;
  whatsappMessage: string;
}

export const WHATSAPP_CONTACT = {
  display: '956 353 223',
  digits: '956353223',
  label: 'WhatsApp de atendimento',
  href: 'tel:+244956353223',
  defaultMessage:
    'Olá, FJ Imóveis & Investimentos! Estava a visitar o vosso site e gostaria de falar com um consultor sobre os imóveis disponíveis e possibilidades de negociação.',
};

export const CALL_CONTACT = {
  display: '944 553 099',
  digits: '944553099',
  label: 'Chamadas diretas',
  href: 'tel:+244944553099',
};

export const AGENCY_INFO = {
  name: 'FJ Imóveis & Investimentos',
  shortName: 'FJ Imóveis',
  tagline: 'Terrenos e vivendas em Angola apresentados com clareza, documentação visível e atendimento direto.',
  region: 'Luanda, Angola',
  phones: [
    {
      display: WHATSAPP_CONTACT.display,
      label: WHATSAPP_CONTACT.label,
      href: WHATSAPP_CONTACT.href,
      isWhatsApp: true,
    },
    {
      display: CALL_CONTACT.display,
      label: CALL_CONTACT.label,
      href: CALL_CONTACT.href,
      isWhatsApp: false,
    },
  ],
  demoCredit: 'Apenas uma demonstração feita por Armando Buela.',
  photoNote:
    'As fotografias reais dos imóveis receberam apenas tratamento leve de luz, nitidez e cor, preservando totalmente a estrutura original.',
};

export const PROPERTIES: PropertyItem[] = [
  {
    slug: 'terreno-240-hectares-novo-seculo',
    id: 'terreno-240ha',
    category: 'terreno',
    categoryLabel: 'Terreno',
    locationGroup: 'Cidade da China / Novo Século',
    title: 'Terreno de 240 Hectares na Primeira Linha',
    shortTitle: 'Terreno 240 ha',
    headline: 'Primeira linha oposto à Cidade da China, direção do Novo Século',
    location: 'Cidade da China / Novo Século',
    locationDetail: 'Primeira linha, no lado oposto à Cidade da China, na direção do Novo Século.',
    priceDisplay: '300.000.000 Kz',
    priceUnit: 'por hectare',
    priceNote: 'Investimento de grande escala em primeira linha, com documentação regularizada e margem de negociação direta.',
    priceNumeric: 300000000,
    currency: 'AOA',
    negotiable: true,
    areaDisplay: '240 hectares',
    imageEnhanced: '/images/terreno-240ha.jpg',
    imageOriginal: '/assets/aistudio/IMG-20261223-WA0007_174a4701.jpg',
    imageAlt: 'Terreno plano de 240 hectares na primeira linha oposto à Cidade da China, direção do Novo Século',
    summary:
      'Área total de 240 hectares em primeira linha com documentação completa: Direito de Superfície e Registo Predial.',
    descriptionParagraphs: [
      'Uma oportunidade pensada para investidores, promotores e grupos que procuram espaço estratégico de primeira linha. Localizado no lado oposto à Cidade da China, na direção do Novo Século.',
      'Conta com documentação regularizada — Direito de Superfície e Registo Predial — garantindo segurança para projetos comerciais, logísticos, industriais ou habitacionais de grande escala.',
    ],
    highlights: [
      'Localização estratégica em primeira linha',
      'Oposto à Cidade da China, direção do Novo Século',
      'Direito de Superfície e Registo Predial regularizados',
      'Excelente potencial para grandes investimentos',
    ],
    specs: [
      { label: 'Área total', value: '240 hectares' },
      { label: 'Valor por hectare', value: '300.000.000 Kz' },
      { label: 'Condição', value: 'Negociável' },
      { label: 'Posição', value: 'Primeira linha' },
      { label: 'Documentação', value: 'Direito de Superfície e Registo Predial' },
    ],
    seoTitle: 'Terreno de 240 Hectares à Venda — Novo Século | FJ Imóveis',
    seoDescription:
      'Terreno à venda na primeira linha, oposto à Cidade da China, direção do Novo Século. 240 hectares com Direito de Superfície e Registo Predial. 300.000.000 Kz/ha.',
    imageHonestyNote:
      'Foto real do terreno com melhoria leve de nitidez, cor natural e enquadramento.',
    whatsappMessage:
      'Olá, FJ Imóveis & Investimentos! Tenho interesse no Terreno de 240 hectares na primeira linha (oposto à Cidade da China, direção do Novo Século — 300.000.000 Kz/ha, negociável). Podem partilhar mais detalhes sobre o Direito de Superfície, Registo Predial e agendar uma conversa ou visita?',
  },
  {
    slug: 'vivenda-t3-1-samba-grande',
    id: 'vivenda-samba',
    category: 'vivenda',
    categoryLabel: 'Vivenda',
    locationGroup: 'Samba Grande',
    title: 'Vivenda T3+1 à Venda na Samba Grande',
    shortTitle: 'Vivenda T3+1 Samba',
    headline: 'Por detrás da Trirumo, junto à Escola de Música Kaposoka',
    location: 'Samba Grande',
    locationDetail: 'Samba Grande, por detrás da Trirumo, junto à Escola de Música Kaposoka.',
    priceDisplay: '40.000.000 Kz',
    priceUnit: 'valor total',
    priceNote: 'Opção acessível com água, luz e acesso rápido à estrada principal, pronta para visita presencial.',
    priceNumeric: 40000000,
    currency: 'AOA',
    negotiable: true,
    areaDisplay: 'T3+1',
    imageEnhanced: '/images/vivenda-samba.jpg',
    imageOriginal: '/assets/aistudio/IMG-20261223-WA0004_88cb27eb.jpg',
    imageAlt: 'Fachada real da Vivenda T3+1 à venda na Samba Grande, por detrás da Trirumo',
    summary:
      'Vivenda T3+1 com água e luz ligadas, a apenas 2 a 3 minutos da estrada principal. Pronta para visita e negociação direta.',
    descriptionParagraphs: [
      'Situada na Samba Grande, por detrás da Trirumo e junto à Escola de Música Kaposoka, esta vivenda T3+1 fica a apenas 2 a 3 minutos da estrada principal.',
      'Composta por varanda, sala ampla, cozinha, 3 quartos, 1 cantina, 1 banheiro e área de lavar, já com água e luz. Apresentamos a foto real da fachada com total transparência e agendamos visita presencial para conhecer o interior.',
    ],
    highlights: [
      '1 Varanda, 1 Sala ampla e 1 Cozinha',
      '3 Quartos e 1 Cantina',
      '1 Banheiro e área de lavar',
      'Água e luz ligadas · 2 a 3 min da estrada principal',
    ],
    specs: [
      { label: 'Tipologia', value: 'T3+1' },
      { label: 'Preço', value: '40.000.000 Kz' },
      { label: 'Condição', value: 'Negociável' },
      { label: 'Acesso', value: '2 a 3 min da estrada principal' },
      { label: 'Infraestruturas', value: 'Água e luz ligadas' },
      { label: 'Referência', value: 'Trirumo / Escola de Música Kaposoka' },
    ],
    seoTitle: 'Vivenda T3+1 à Venda na Samba Grande | FJ Imóveis',
    seoDescription:
      'Vivenda T3+1 à venda na Samba Grande, por detrás da Trirumo, junto à Escola de Música Kaposoka. Água e luz. 40.000.000 Kz negociável.',
    imageHonestyNote:
      'Foto real e inalterada da estrutura da fachada, apenas com luz e nitidez equilibradas.',
    whatsappMessage:
      'Olá, FJ Imóveis & Investimentos! Tenho interesse na Vivenda T3+1 à venda na Samba Grande (40.000.000 Kz, negociável). Ainda está disponível? Gostaria de esclarecer os detalhes e marcar uma visita presencial.',
  },
];

export function getPropertyBySlug(slug: string): PropertyItem | undefined {
  return PROPERTIES.find((item) => item.slug === slug);
}

export function getBaseUrl(): string {
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/$/, '');
  }
  return 'http://localhost:3000';
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/244${WHATSAPP_CONTACT.digits}?text=${encodeURIComponent(message)}`;
}
