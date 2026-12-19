export const base = '/developer-portfolio/';
export const site = 'https://ivanpedrosd3.github.io' + base;
export const links = Object.freeze({
  github: 'https://github.com/ivanpedrosd3',
  linkedin: 'https://www.linkedin.com/in/ivanpedro/',
  contactEmail: 'mailto:ivanpedrosd3@gmail.com',
  contactWhatsApp: 'https://wa.me/5575988377031',
  whatsapp: 'https://github.com/ivanpedrosd3/whatsapp-cloud-api-demo',
  pix: 'https://github.com/ivanpedrosd3/pix-payment-demo',
  admin: 'https://github.com/ivanpedrosd3/fullstack-admin-dashboard',
  lpr: 'https://github.com/ivanpedrosd3/plate-recognition-demo',
  n8n: 'https://github.com/ivanpedrosd3/n8n-automation-demo',
  marketplace: 'https://github.com/ivanpedrosd3/marketplace-payment-split-demo',
  agent: 'https://github.com/ivanpedrosd3/ai-agent-orchestration-demo',
  lprDemo: 'https://ivanpedrosd3.github.io/plate-recognition-demo/'
});
export const languages = ['en', 'pt'];
const tech = {
  whatsapp: ['Node.js', 'REST APIs', 'Webhooks', 'Docker'],
  pix: ['React', 'Node.js', 'MySQL', 'Docker'],
  admin: ['React', 'Express', 'MySQL', 'Playwright'],
  lpr: ['Flutter', 'Dart', 'Computer vision', 'OCR'],
  n8n: ['n8n', 'Node.js', 'MySQL', 'Docker'],
  marketplace: ['React', 'TypeScript', 'MySQL', 'Docker'],
  agent: ['Node.js', 'TypeScript', 'RabbitMQ', 'MySQL']
};
export const copy = {
  en: {
    locale: 'en', language: 'English', other: 'Português', otherHref: base+'pt/', self: base,
    title: 'Ivan Pedro — Full Stack Developer & IT Coordinator',
    description: 'Full Stack developer based in Brazil. Web and mobile applications, API integrations, automation and software house partnerships. Explore original, documented demos.',
    nav: ['Projects', 'Services', 'About', 'Contact'], skip: 'Skip to content',
    role: 'Full Stack Developer · IT Coordinator',
    headline: ['Software that solves', 'real business needs.'],
    intro: 'I build web and mobile applications, reliable APIs and integrations. I turn business requirements into maintainable software, from implementation to deployment.',
    cta: 'Discuss your project', projectsCta: 'Explore my work',
    availability: 'Available for freelance projects and software house partnerships', location: 'Brazil · Remote',
    focusTitle: 'From idea to implementation',
    focus: [['01','Build','Web, mobile & backend'],['02','Integrate','APIs, Pix & WhatsApp'],['03','Deliver','Tests, Docker & deployment']],
    projectsTitle: 'Selected projects', projectsIntro: 'Original, runnable demonstrations with documented architecture, automated tests and synthetic data.',
    viewCode: 'View repository', demo: 'Local demonstration', liveDemo: 'Online demonstration', tryDemo: 'Try demo', illustrative: 'Concept illustration · not a live demo',
    projects: [
      {key:'whatsapp',name:'WhatsApp Cloud API',description:'Mock-first messaging service designed around reliable delivery workflows. Explores authenticated webhooks, event deduplication and asynchronous processing.',proof:'Simulated provider · delivery states & tests',stack:tech.whatsapp,url:links.whatsapp},
      {key:'pix',name:'Pix payment integration',description:'A simulated checkout with payment creation, signed events, idempotency and reconciliation. No real money is transferred.',proof:'Non-payable demo code · isolated mock',stack:tech.pix,url:links.pix},
      {key:'admin',name:'Full Stack admin dashboard',description:'Customer and order operations with role-scoped data, session authentication, transactional audit and optimistic concurrency.',proof:'Fictional records · verified UI and API flows',stack:tech.admin,url:links.admin},
      {key:'lpr',name:'Plate recognition lab',description:'Upload vehicle photographs for automatic plate localization and on-device character recognition, with region overlays and rejection of uncertain readings.',proof:'Local OCR · Brazilian plate formats',stack:tech.lpr,url:links.lpr,demoUrl:links.lprDemo},
      {key:'n8n',name:'n8n workflow automation',description:'Lead intake, enrichment and scheduled follow-up using real n8n workflows, SQL persistence and simulated WhatsApp delivery.',proof:'Real n8n workflow tests · mock delivery',stack:tech.n8n,url:links.n8n},
      {key:'marketplace',name:'Marketplace payment split',description:'Multi-seller checkout with commission snapshots, signed mock payment events, partial refunds, seller reports and ledger reconciliation.',proof:'Simulated payments · verified MySQL and browser',stack:tech.marketplace,url:links.marketplace},
      {key:'agent',name:'AI agent orchestration',description:'Asynchronous support and sales routing with session context, durable RabbitMQ delivery, retries, budget limits and human approval of synthetic tickets.',proof:'Mock model · real queue and approval tests',stack:tech.agent,url:links.agent}
    ],
    servicesTitle:'How I can help', servicesIntro:'Focused implementation for teams that need reliable delivery and practical solutions.',
    services:[
      ['Web & mobile applications','Responsive React interfaces, Flutter & Dart applications, Android development.'],
      ['APIs & integrations','Node.js services, REST APIs, webhooks, WhatsApp Cloud API and Pix payment workflows.'],
      ['Automation & infrastructure','n8n, event-driven workflows, RabbitMQ, Docker, Linux, VPS and PM2 deployment.'],
      ['Data & computer vision','MySQL, MongoDB, OCR and YOLO-based recognition workflows.']
    ],
    aboutTitle:'Engineering for maintainability', aboutText:'I’m Ivan Pedro, a Full Stack Developer and IT Coordinator working professionally since February 2024. My background spans development, system integration, production deployments and troubleshooting. I care about understandable code, safe data handling and reproducible delivery.',
    educationLabel:'Education', education:'Systems Analysis and Development · UniCesumar', educationNote:'Coursework completed',
    experienceLabel:'Professional experience', experience:'Since February 2024',
    skillsTitle:'Technical focus', skills:[
      ['Backend','Node.js · Express.js · JavaScript · TypeScript · REST APIs'],
      ['Web & Mobile','React · HTML · CSS · Flutter · Dart · Android · iOS'],
      ['Databases','MySQL · MongoDB · SQL'],
      ['Integrations','WhatsApp Cloud API · Pix · Webhooks · Payment Gateways · Payment Splitting'],
      ['Automation & Messaging','n8n · RabbitMQ · Workflow Automation · Event-Driven Architecture'],
      ['AI & Computer Vision','AI Agent Orchestration · Human-in-the-Loop · YOLO · OCR · License Plate Recognition'],
      ['Infrastructure & DevOps','Linux · VPS · PM2 · Docker · Docker Compose · Git · GitHub Actions · CI/CD'],
      ['Software Quality','Automated Testing · Integration Testing · Playwright · axe-core · Debugging']
    ],
    contactTitle:'Have a project in mind?', contactText:'Tell me about your requirements. I’m open to freelance engagements and technical partnerships with software houses in Brazil and internationally.',
    contactEmail:'Send an email', contactWhatsApp:'Chat on WhatsApp', linkedin:'Message me on LinkedIn', github:'Explore my GitHub', footer:'Original portfolio · Demonstrations use fictional data.'
  },
  pt: {
    locale:'pt-BR', language:'Português', other:'English', otherHref:base, self:base+'pt/',
    title:'Ivan Pedro — Desenvolvedor Full Stack & Coordenador de TI',
    description:'Desenvolvedor Full Stack no Brasil. Aplicações web e mobile, integrações de APIs, automação e parcerias com software houses. Conheça projetos autorais e documentados.',
    nav:['Projetos','Serviços','Sobre','Contato'], skip:'Pular para o conteúdo',
    role:'Desenvolvedor Full Stack · Coordenador de TI',
    headline:['Software para resolver', 'necessidades reais.'],
    intro:'Desenvolvo aplicações web e mobile, APIs confiáveis e integrações. Transformo requisitos de negócio em software sustentável, da implementação à implantação.',
    cta:'Conversar sobre seu projeto', projectsCta:'Conhecer meus projetos',
    availability:'Disponível para projetos freelance e parcerias com software houses', location:'Brasil · Remoto',
    focusTitle:'Da ideia à implementação',
    focus:[['01','Desenvolver','Web, mobile e backend'],['02','Integrar','APIs, Pix e WhatsApp'],['03','Entregar','Testes, Docker e deploy']],
    projectsTitle:'Projetos selecionados', projectsIntro:'Demonstrações autorais e executáveis, com arquitetura documentada, testes automatizados e dados fictícios.',
    viewCode:'Ver repositório', demo:'Demonstração local', liveDemo:'Demonstração online', tryDemo:'Testar demonstração', illustrative:'Ilustração conceitual · não é uma demo ao vivo',
    projects:[
      {key:'whatsapp',name:'WhatsApp Cloud API',description:'Serviço de mensagens com provedor simulado, focado em confiabilidade. Demonstra webhooks autenticados, deduplicação de eventos e processamento assíncrono.',proof:'Provedor simulado · estados e testes',stack:tech.whatsapp,url:links.whatsapp},
      {key:'pix',name:'Integração de pagamentos Pix',description:'Checkout simulado com criação de pagamentos, eventos assinados, idempotência e conciliação. Não há transferência de dinheiro real.',proof:'Código fictício não pagável · mock isolado',stack:tech.pix,url:links.pix},
      {key:'admin',name:'Painel administrativo Full Stack',description:'Gestão de clientes e pedidos com isolamento por perfil, autenticação por sessão, auditoria transacional e concorrência otimista.',proof:'Registros fictícios · fluxos de UI e API validados',stack:tech.admin,url:links.admin},
      {key:'lpr',name:'Reconhecimento de placas',description:'Envie fotos de veículos para localizar a placa e reconhecer caracteres automaticamente, com processamento local, marcação da região e rejeição de leituras incertas.',proof:'OCR local · padrões de placas brasileiras',stack:tech.lpr,url:links.lpr,demoUrl:links.lprDemo},
      {key:'n8n',name:'Automação de workflows com n8n',description:'Captação de leads, enriquecimento e follow-up agendado com workflows reais do n8n, persistência SQL e envio simulado de WhatsApp.',proof:'Workflows n8n validados · envio simulado',stack:tech.n8n,url:links.n8n},
      {key:'marketplace',name:'Marketplace com split de pagamentos',description:'Checkout multivendedor com comissões, eventos de pagamento simulados e assinados, estornos parciais, relatórios e conciliação de ledger.',proof:'Pagamentos simulados · MySQL e navegador validados',stack:tech.marketplace,url:links.marketplace},
      {key:'agent',name:'Orquestração de agentes de IA',description:'Triagem assíncrona de suporte e vendas com contexto de sessão, fila RabbitMQ persistente, retentativas, limites de uso e aprovação humana de tickets fictícios.',proof:'Modelo simulado · fila e aprovação validadas',stack:tech.agent,url:links.agent}
    ],
    servicesTitle:'Como posso ajudar', servicesIntro:'Implementação focada para equipes que precisam de soluções práticas e entregas confiáveis.',
    services:[
      ['Aplicações web e mobile','Interfaces responsivas em React, aplicações Flutter e Dart, desenvolvimento Android.'],
      ['APIs e integrações','Serviços Node.js, REST APIs, webhooks, WhatsApp Cloud API e fluxos de pagamentos Pix.'],
      ['Automação e infraestrutura','n8n, fluxos orientados a eventos, RabbitMQ, Docker, Linux, VPS e deploy com PM2.'],
      ['Dados e visão computacional','MySQL, MongoDB, OCR e fluxos de reconhecimento com YOLO.']
    ],
    aboutTitle:'Engenharia com foco em manutenção', aboutText:'Sou Ivan Pedro, Desenvolvedor Full Stack e Coordenador de TI, com atuação profissional desde fevereiro de 2024. Minha experiência abrange desenvolvimento, integração de sistemas, implantação em produção e resolução de problemas. Valorizo código compreensível, tratamento seguro de dados e entregas reproduzíveis.',
    educationLabel:'Formação', education:'Análise e Desenvolvimento de Sistemas · UniCesumar', educationNote:'Disciplinas concluídas',
    experienceLabel:'Experiência profissional', experience:'Desde fevereiro de 2024',
    skillsTitle:'Competências técnicas', skills:[
      ['Backend','Node.js · Express.js · JavaScript · TypeScript · APIs REST'],
      ['Web e mobile','React · HTML · CSS · Flutter · Dart · Android · iOS'],
      ['Bancos de dados','MySQL · MongoDB · SQL'],
      ['Integrações','WhatsApp Cloud API · Pix · Webhooks · Gateways de pagamento · Split de pagamentos'],
      ['Automação e mensageria','n8n · RabbitMQ · Automação de workflows · Arquitetura orientada a eventos'],
      ['IA e visão computacional','Orquestração de agentes de IA · Aprovação humana (HITL) · YOLO · OCR · Reconhecimento de placas'],
      ['Infraestrutura e DevOps','Linux · VPS · PM2 · Docker · Docker Compose · Git · GitHub Actions · CI/CD'],
      ['Qualidade de software','Testes automatizados · Testes de integração · Playwright · axe-core · Depuração']
    ],
    contactTitle:'Tem um projeto em mente?', contactText:'Conte-me sobre seus requisitos. Estou disponível para projetos freelance e parcerias técnicas com software houses no Brasil e no exterior.',
    contactEmail:'Enviar e-mail', contactWhatsApp:'Falar no WhatsApp', linkedin:'Falar comigo no LinkedIn', github:'Conhecer meu GitHub', footer:'Portfólio autoral · Demonstrações utilizam dados fictícios.'
  }
};
