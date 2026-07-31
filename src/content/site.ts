/**
 * Todo o copy e os dados da página em um lugar só (Fase 2).
 * Números e provas vêm do site atual — nada foi inventado.
 */

export const WHATSAPP_NUMBER = "5519990196538";
export const WHATSAPP_DISPLAY = "(19) 99019-6538";
export const EMAIL = "contato@marinti.com";
export const CALENDLY_URL = "https://calendly.com/ferplew/30min";
export const MARINCORE_URL = "https://marincore.com";

export const WHATSAPP_MESSAGE =
  "Olá, Fernando! Quero pedir um diagnóstico da minha operação de e-commerce.";

export const buildWhatsAppLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const hero = {
  kicker: "MARIN·TI // PAINEL DA OPERAÇÃO",
  headline: "Estoque furado, anúncio pausado, pedido fora do ERP.",
  headlineHighlight: "É por aí que a venda vaza.",
  subheadline:
    "Estruturo lojas, marketplaces e integrações com ERP para operações de e-commerce no Brasil. Bling, Omie, Mercado Livre, Shopee, Shopify e VTEX rodando como uma operação só — sem você apagar incêndio toda semana.",
  ctaPrimary: "Pedir diagnóstico da operação",
  ctaSecondary: "Ver como trabalho",
  stats: [
    { value: 7, suffix: "+", label: "anos operando e-commerce" },
    { value: 59, suffix: "+", label: "integrações disponíveis" },
    { value: 3, suffix: "", label: "idiomas de atendimento" },
  ],
};

// Eventos do ticker de status — vocabulário real de operação, decorativo mas verossímil.
// Não citam clientes nem números de faturamento.
export const tickerEvents = [
  "SYNC estoque · Bling ⇄ Mercado Livre · OK",
  "PEDIDO novo · Shopee → ERP · importado",
  "PREÇO atualizado · 3 canais · OK",
  "ANÚNCIO reativado · catálogo revisado",
  "NF-e emitida · pedido faturado",
  "RASTREIO enviado ao cliente · OK",
  "ESTOQUE conciliado · sem ruptura",
  "BUY BOX monitorada · Mercado Livre",
];

export const about = {
  label: "Quem responde por isso",
  titleStart: "Olá, eu sou o",
  titleHighlight: "Fernando",
  paragraphs: [
    "Há mais de 7 anos ajudo lojas, indústrias e distribuidores a parar de improvisar no digital. A Marin TI existe para resolver o que ninguém quer encarar: o ERP que não conversa com a loja, o marketplace que come margem, o estoque desencontrado entre canais.",
    "Trabalho com você no projeto inteiro, do briefing à operação rodando. Site, e-commerce, marketplace, hub e ERP, tudo conectado. Sem terceirizar a parte difícil, sem te empurrar para outro fornecedor.",
    "O que eu entrego não é peça bonita de portfólio. É operação que escala sem você apagar incêndio toda semana.",
  ],
  features: [
    "Visão 360° do e-commerce",
    "Automação de estoque e pedidos",
    "Autoridade multi-plataforma",
    "Foco no resultado",
  ],
  yearsBadge: "7+",
  yearsLabel: "anos de experiência",
};

export type Channel = {
  name: string;
  benefit: string;
};

export const channelsSection = {
  label: "Soluções por canal",
  title: "Onde você quer",
  titleHighlight: "vender mais?",
  description:
    "Cada marketplace tem regra, algoritmo e armadilha próprios. Opero todos há anos e sei o que dá retorno.",
  cta: "Quero vender neste canal",
};

export const channels: Channel[] = [
  {
    name: "Mercado Livre",
    benefit:
      "Buy Box, Mercado Ads e Envios Full sob controle. Mais visibilidade, menos comissão queimada.",
  },
  {
    name: "Shopee",
    benefit:
      "Catálogo otimizado para o algoritmo, frete grátis estratégico e cupom que converte de verdade.",
  },
  {
    name: "Amazon",
    benefit:
      "FBA, A+ Content e Brand Registry. Operação madura para quem quer ticket médio maior.",
  },
  {
    name: "Magalu",
    benefit:
      "Magalu Ads, status de parceiro e posicionamento dentro do hub do magazine.",
  },
  {
    name: "Shopify",
    benefit:
      "Loja própria com checkout transparente, apps nativos e seu ERP integrado em produção.",
  },
  {
    name: "VTEX",
    benefit:
      "Implantação enterprise, FastStore headless e várias contas numa stack só.",
  },
];

export type Integration = {
  name: string;
  file: string; // nome do arquivo em src/assets/brands
  hover: string; // o que a Marin TI faz nessa integração
  todo?: boolean; // logo placeholder aguardando SVG oficial
  big?: boolean; // arquivo com muita área em branco: renderiza maior
};

export type IntegrationCategory = {
  key: string;
  title: string;
  code: string;
  items: Integration[];
};

export const integrationsSection = {
  label: "Integrações",
  title: "Os canais que você vende,",
  titleHighlight: "falando a mesma língua",
  description:
    "Marketplace, plataforma e ERP não foram feitos para conversar entre si. Meu trabalho é fazer estoque, preço e pedido baterem em todos, o dia inteiro.",
};

export const integrationCategories: IntegrationCategory[] = [
  {
    key: "marketplaces",
    title: "Marketplaces",
    code: "CANAL://MARKETPLACE",
    items: [
      { name: "Mercado Livre", file: "mercadolivre.png", hover: "Buy Box, Mercado Ads, Envios Full e catálogo sincronizado com seu ERP.", big: true },
      { name: "Shopee", file: "shopee.png", hover: "Catálogo otimizado para o algoritmo, frete e cupons sob estratégia." },
      { name: "Amazon", file: "amazon.png", hover: "FBA, A+ Content, Brand Registry e estoque conciliado." },
      { name: "Magalu", file: "magalu.png", hover: "Integração de catálogo e pedidos com o ecossistema Magalu." },
      { name: "Americanas", file: "americanas.png", hover: "Publicação de catálogo e integração de pedidos com o ERP." },
      { name: "Casas Bahia", file: "casasbahia.svg", hover: "Catálogo, preço e estoque integrados ao marketplace.", big: true },
      { name: "Shein", file: "shein.png", hover: "Operação de catálogo e pedidos no marketplace de moda." },
      { name: "TikTok Shop", file: "tiktokshop.png", hover: "Loja conectada ao catálogo e pedidos integrados à operação." },
      { name: "AliExpress", file: "aliexpress.svg", hover: "Publicação e integração de pedidos no marketplace internacional." },
      { name: "Netshoes", file: "netshoes.svg", hover: "Catálogo e pedidos integrados para o vertical esportivo.", todo: true },
    ],
  },
  {
    key: "plataformas",
    title: "Plataformas",
    code: "CANAL://LOJA-PRÓPRIA",
    items: [
      { name: "Shopify", file: "shopify.png", hover: "Loja completa, checkout transparente e ERP integrado em produção." },
      { name: "VTEX", file: "vtex.png", hover: "Implantação enterprise e FastStore headless." },
      { name: "Nuvemshop", file: "nuvemshop.webp", hover: "Loja implantada e integrada a marketplaces e ERP.", big: true },
      { name: "Tray", file: "tray.svg", hover: "Loja e integrações nativas com os principais marketplaces.", todo: true },
      { name: "WooCommerce", file: "woocommerce.png", hover: "Loja sob WordPress com integrações de estoque e pedido." },
      { name: "Wake", file: "wake.svg", hover: "Plataforma enterprise implantada e integrada à operação.", todo: true },
    ],
  },
  {
    key: "erps",
    title: "ERPs & Hubs",
    code: "BACKOFFICE://ERP+HUB",
    items: [
      { name: "Bling", file: "bling.svg", hover: "Pedidos, NF-e e estoque sincronizados com todos os canais." },
      { name: "Omie", file: "omie.png", hover: "ERP financeiro e fiscal conectado à operação de venda." },
      { name: "Tiny", file: "tiny.svg", hover: "Gestão de pedidos e estoque integrada aos marketplaces.", todo: true },
      { name: "Linx", file: "linx.svg", hover: "Integração do ERP ao e-commerce e marketplaces.", todo: true },
      { name: "Olist", file: "olist.svg", hover: "Operação plugada ao ecossistema de canais do Olist." },
      { name: "Lexos Hub", file: "lexos.png", hover: "Hub de integração multicanal para catálogo e pedidos." },
    ],
  },
];

export const diagnosisSection = {
  label: "Por onde começar",
  title: "Primeiro a gente descobre",
  titleHighlight: "onde a venda está vazando",
  description:
    "O diagnóstico é uma análise completa da sua operação: onde o estoque desencontra, qual canal come margem, o que trava a conversão. Você sai com um mapa claro do que consertar primeiro — com ou sem a Marin TI na execução.",
  bullets: [
    "Análise de conversão da loja e dos anúncios",
    "Auditoria das integrações: loja ⇄ ERP ⇄ marketplaces",
    "Revisão de estoque, preço e margem por canal",
    "Benchmarking com concorrentes do seu segmento",
  ],
  cta: "Pedir diagnóstico da operação",
  note: "Primeira conversa gratuita, pelo WhatsApp ou vídeo. Sem compromisso.",
};

export type Service = {
  title: string;
  description: string;
  features: string[];
  size: "lg" | "md";
};

export const servicesSection = {
  label: "Serviços",
  title: "O que eu construo",
  titleHighlight: "para a sua operação",
  description:
    "Do briefing à operação rodando: site, loja, marketplaces e ERP conectados por quem responde pelo projeto inteiro.",
  ctaSpecialist: "Conversar sobre este serviço",
  ctaProposal: "Pedir proposta personalizada",
};

export const services: Service[] = [
  {
    title: "Criação de sites",
    description:
      "Sites institucionais e landing pages que carregam rápido, ranqueiam e convertem.",
    features: ["Sites institucionais", "Landing pages", "SEO técnico", "Design responsivo"],
    size: "lg",
  },
  {
    title: "E-commerce full service",
    description: "Loja virtual completa, implantada e integrada nas principais plataformas.",
    features: ["Tray", "Nuvemshop", "VTEX", "Shopify", "WooCommerce"],
    size: "md",
  },
  {
    title: "Marketplaces em escala",
    description: "Gestão e otimização nos maiores marketplaces do Brasil.",
    features: ["Mercado Livre", "Amazon", "Shopee", "Magalu", "Shein", "TikTok Shop"],
    size: "md",
  },
  {
    title: "Integração de sistemas",
    description:
      "ERP, hub e loja falando a mesma língua: estoque, preço e pedido batendo em todos os canais.",
    features: ["Tiny", "Bling", "Ideris", "Lexos Hub"],
    size: "lg",
  },
];

export const additionalServices = [
  "Desenvolvimento custom",
  "Otimização de performance",
  "Analytics & métricas",
  "Arquitetura de sistemas",
];

export type ConsultingItem = {
  title: string;
  description: string;
  features: string[];
};

export const consultingSection = {
  label: "Consultoria & assessoria",
  title: "Quando você precisa de",
  titleHighlight: "estratégia, não só execução",
  description:
    "Assessoria para levar a operação ao próximo nível, com plano claro e acompanhamento de quem opera esses canais todos os dias.",
  benefitsTitle: "Por que essa consultoria funciona",
  benefits: [
    "Mais de 7 anos de operação no mercado digital",
    "Metodologia aplicada com dezenas de clientes",
    "Acompanhamento direto, sem repasse para terceiros",
    "Metas medíveis: conversão, margem e ROI",
  ],
  benefitsDescription:
    "A primeira conversa é gratuita: você conta como a operação roda hoje, eu digo o que atacaria primeiro.",
  cta: "Agendar conversa gratuita",
};

export const consultingItems: ConsultingItem[] = [
  {
    title: "Diagnóstico de e-commerce",
    description:
      "Análise completa da operação atual: gargalos, oportunidades e o que otimizar primeiro para vender mais.",
    features: ["Análise de conversão", "Auditoria de UX/UI", "Benchmarking competitivo"],
  },
  {
    title: "Estratégia de marketplaces",
    description:
      "Plano de entrada e expansão nos marketplaces certos para o seu produto, com visibilidade e margem.",
    features: ["Seleção de canais", "Precificação competitiva", "Gestão de anúncios"],
  },
  {
    title: "Otimização de performance",
    description:
      "Melhoria contínua dos indicadores que pagam a conta: conversão, ticket médio, CAC e LTV.",
    features: ["KPIs personalizados", "Dashboards em tempo real", "Relatórios executivos"],
  },
  {
    title: "Consultoria de crescimento",
    description:
      "Estratégia de escala para quem quer crescer rápido sem quebrar o caixa nem a operação.",
    features: ["Plano de expansão", "Automação de processos", "Gestão de estoque"],
  },
  {
    title: "Treinamento de equipes",
    description:
      "Sua equipe operando e-commerce, marketplaces e ferramentas com autonomia.",
    features: ["Workshops práticos", "Material exclusivo", "Suporte contínuo"],
  },
  {
    title: "Aceleração de vendas",
    description:
      "Programa intensivo para quem precisa de resultado mensurável em pouco tempo.",
    features: ["Plano de 90 dias", "Acompanhamento semanal", "Metas claras"],
  },
];

export const schedulingSection = {
  label: "Agenda",
  title: "Marque uma conversa de 30 minutos",
  description:
    "Escolha o horário e a gente conversa por Google Meet ou Microsoft Teams. Primeira conversa gratuita, para entender sua operação.",
  benefits: [
    { title: "Reunião online", description: "Google Meet ou Microsoft Teams, de onde você estiver." },
    { title: "Horário flexível", description: "A agenda mostra só horários realmente livres." },
    { title: "Sem compromisso", description: "Você sai da conversa sabendo o que atacar primeiro." },
  ],
  note: "Reuniões via Google Meet ou Microsoft Teams",
  loadLabel: "Carregando a agenda…",
};

export const marinCore = {
  title: "Marin",
  titleHighlight: "Core",
  description:
    "Sua operação de e-commerce operada por IA. O Marin Core conecta Claude, ChatGPT e Gemini direto à sua conta do Mercado Livre.",
  cta: "Conhecer o Marin Core",
  recommended: "Recomendado para",
  claudeSubtitle: "Melhor experiência MCP",
};

export type FaqItem = { question: string; answer: string };

export const faqSection = {
  label: "FAQ",
  title: "Perguntas",
  titleHighlight: "frequentes",
  description: "Prazos, plataformas e como o trabalho funciona na prática.",
};

export const faqs: FaqItem[] = [
  {
    question: "Quais serviços a Marin TI oferece?",
    answer:
      "Criação de sites e landing pages, e-commerce completo, gestão e otimização de marketplaces, integração de ERPs (Tiny, Bling, Ideris) e consultoria de estratégia digital e crescimento de vendas online.",
  },
  {
    question: "Qual é o prazo médio para desenvolver um e-commerce?",
    answer:
      "Depende da complexidade. Um e-commerce básico sai em 2 a 4 semanas; projetos com integrações complexas levam de 6 a 12 semanas. Depois da análise inicial você recebe um cronograma detalhado.",
  },
  {
    question: "Com quais plataformas de e-commerce vocês trabalham?",
    answer:
      "Shopify, WooCommerce, VTEX, Nuvemshop, Magento, OpenCart e PrestaShop. Também integro com marketplaces como Mercado Livre, Amazon, Shopee, Magalu e Americanas.",
  },
  {
    question: "Como funciona o diagnóstico e a consultoria?",
    answer:
      "Começa com uma conversa gratuita para entender sua operação. Depois faço um diagnóstico completo, aponto onde a venda está vazando e monto um plano de ação com metas claras e acompanhamento contínuo.",
  },
  {
    question: "Qual é o investimento para criar um site ou e-commerce?",
    answer:
      "Varia com o escopo. Trabalho com proposta personalizada depois de entender o que sua operação precisa. Chame no WhatsApp para uma cotação gratuita, sem compromisso.",
  },
  {
    question: "Vocês oferecem suporte após a entrega do projeto?",
    answer:
      "Sim. Há pacotes de suporte e manutenção contínua, e treino a sua equipe para gerenciar a plataforma com autonomia.",
  },
];

export const contactSection = {
  title: "Sua operação inteira,",
  titleHighlight: "num painel só.",
  whatsappLabel: "Chame no WhatsApp:",
  formTitle: "Pedir diagnóstico",
  formName: "Seu nome",
  formNamePlaceholder: "Como posso te chamar?",
  formNameError: "Preciso do seu nome para abrir a conversa.",
  formCompany: "Empresa",
  formCompanyPlaceholder: "Nome da sua empresa (opcional)",
  formWhatsapp: "Seu WhatsApp",
  formWhatsappPlaceholder: "(19) 99999-9999",
  formWhatsappError: "Esse número parece incompleto. Use DDD + número, ex.: (19) 99999-9999.",
  formSubmit: "Enviar pelo WhatsApp",
  formHint: "O botão abre o WhatsApp com a mensagem pronta — você só confirma o envio.",
  infoTitle: "Vamos conversar sobre a sua operação?",
  infoDescription:
    "Me conte como sua operação roda hoje — loja, canais, ERP — e eu digo o que atacaria primeiro.",
  lgpd:
    "Ao enviar, você concorda com o tratamento dos dados fornecidos para atendimento, conforme a LGPD. Seus dados não serão compartilhados com terceiros.",
  location: "Americana, SP - Brasil",
  copyEmail: "Copiar e-mail",
  copiedEmail: "E-mail copiado!",
  sendEmail: "Enviar e-mail",
};

export const buildFormMessage = (name: string, company: string) => {
  const companyText = company ? ` da empresa ${company}` : "";
  return `Olá, Fernando! 👋\n\nMeu nome é ${name}${companyText}.\n\nQuero pedir um diagnóstico da minha operação de e-commerce.`;
};

export const footer = {
  links: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Integrações", href: "#integracoes" },
    { label: "Contato", href: "#contato" },
  ],
  rights: "Todos os direitos reservados.",
};

export const notFound = {
  code: "404",
  title: "Essa página não existe — como um pedido sem rastreio.",
  description: "O endereço pode ter mudado ou nunca existiu. O caminho de volta está aqui:",
  cta: "Voltar para o início",
};
