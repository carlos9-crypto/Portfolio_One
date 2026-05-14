export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  businessModel?: string;
  status: ProjectStatus;
  techStack: string[];
  uiLibrary?: string;
  skills: string[];
  links: {
    repo?: string;           // GitHub repo
    demo?: string;           // Demo live
    folder: string;          // Carpeta local
    readme: string;          // README.md
    decisions: string;       // DECISION_LOG.md
    challenges: string;      // CHALLENGES.md
    src: string;             // Código fuente
  };
  metrics: {
    linesOfCode: number;
    timeSpent: string;
    performanceGain?: string;
  };
}

export const projects: Project[] = [
  {
    id: 'microshop',
    number: '#9',
    title: 'MicroShop',
    tagline: 'Tienda de nicho con procesamiento de pagos simulado',
    description: 'E-commerce completo con carrito de compras, gestión de inventario y checkout simulado.',
    businessModel: 'Tienda de nicho con procesamiento de pagos simulado',
    status: 'completed',
    techStack: ['Vue 3', 'Sylex', 'LocalStack', 'DynamoDB'],
    uiLibrary: 'Tailwind CSS',
    skills: ['Frontend', 'Backend', 'Cloud', 'Payment Integration'],
    links: {
      folder: '/projects/micro-shop/microshop',  // ← Apunta a la subcarpeta
      readme: '/projects/micro-shop/README.md',
      decisions: '/projects/micro-shop/DECISION_LOG.md',
      challenges: '/projects/micro-shop/CHALLENGES.md',
      src: '/projects/micro-shop/microshop/src',  // ← Código fuente
      repo: 'https://github.com/carlos9-crypto/The_Change2/tree/main/projects/micro-shop/microshop',
    },
    metrics: {
      linesOfCode: 4500,
      timeSpent: '2 meses',
      performanceGain: '60% más rápido',
    },
  },
  {
    id: 'crypto-dash',
    number: '#10',
    title: 'CryptoDash',
    tagline: 'Dashboard de criptomonedas con alertas de precio',
    description: 'Panel de control para tracking de criptoactivos con notificaciones vía email.',
    businessModel: 'Dashboard de criptomonedas con alertas de precio vía email',
    status: 'completed',
    techStack: ['React', 'Go', 'LocalStack', 'SNS'],
    uiLibrary: 'Shadcn/ui',
    skills: ['Real-time Data', 'Event-Driven', 'Cloud'],
    links: {
      folder: '/projects/crypto-dash/CryptoDash',
      readme: '/projects/crypto-dash/README.md',
      decisions: '/projects/crypto-dash/DECISION_LOG.md',
      challenges: '/projects/crypto-dash/CHALLENGES.md',
      src: '/projects/crypto-dash/CryptoDash/src',
      repo: 'https://github.com/carlos9-crypto/CryptoDash',
    },
    metrics: {
      linesOfCode: 3800,
      timeSpent: '6 semanas',
    },
  },
  {
    id: 'pay-split',
    number: '#11',
    title: 'PaySplit',
    tagline: 'App para dividir cuentas de restaurante',
    description: 'PWA que permite dividir cuentas, calcular propinas y gestionar pagos compartidos.',
    businessModel: 'App para dividir cuentas de restaurante entre amigos',
    status: 'completed',
    techStack: ['PWA', 'FastAPI', 'Docker'],
    uiLibrary: 'DaisyUI',
    skills: ['Mobile-First', 'Offline-First', 'API Design'],
    links: {
      folder: '/projects/pay-split/PaySplit',
      readme: '/projects/pay-split/README.md',
      decisions: '/projects/pay-split/DECISION_LOG.md',
      challenges: '/projects/pay-split/CHALLENGES.md',
      src: '/projects/pay-split/PaySplit/src',
      repo: 'https://github.com/carlos9-crypto/PaySplit',
    },
    metrics: {
      linesOfCode: 2800,
      timeSpent: '1 mes',
    },
  },
  {
    id: 'inventory-edge',
    number: '#12',
    title: 'InventoryEdge',
    tagline: 'Control de stock con alertas automáticas',
    description: 'Sistema de gestión de inventario con predicción de reorden.',
    businessModel: 'Control de stock con alertas automáticas de reabastecimiento',
    status: 'completed',
    techStack: ['Vue 3', 'Flask', 'LocalStack', 'SQS'],
    uiLibrary: 'Material UI',
    skills: ['Inventory Management', 'Queue Systems', 'Predictive Analytics'],
    links: {
      folder: '/projects/inventory-edge/InventoryEdge',
      readme: '/projects/inventory-edge/README.md',
      decisions: '/projects/inventory-edge/DECISION_LOG.md',
      challenges: '/projects/inventory-edge/CHALLENGES.md',
      src: '/projects/inventory-edge/InventoryEdge/src',
      repo: 'https://github.com/carlos9-crypto/InventoryEdge',
    },
    metrics: {
      linesOfCode: 3500,
      timeSpent: '2 meses',
      performanceGain: '80% reducción en stock-outs',
    },
  },
  {
    id: 'giftcard-hub',
    number: '#13',
    title: 'GiftCard Hub',
    tagline: 'Marketplace de tarjetas de regalo digitales',
    description: 'Plataforma para comprar, vender e intercambiar gift cards digitales.',
    businessModel: 'Marketplace de tarjetas de regalo digitales',
    status: 'completed',
    techStack: ['React', 'Go', 'LocalStack', 'S3'],
    uiLibrary: 'Tailwind CSS',
    skills: ['Marketplace', 'Security', 'Cloud Storage'],
    links: {
      folder: '/projects/giftcard-hub/GiftCardHub',
      readme: '/projects/giftcard-hub/GiftCardHub/README.md',
      decisions: '/projects/giftcard-hub/GiftCardHub/DECISION_LOG.md',
      challenges: '/projects/giftcard-hub/GiftCardHub/CHALLENGES.md',
      src: '/projects/giftcard-hub/GiftCardHub/src',
      repo: 'https://github.com/carlos9-crypto/GiftCardHub',
    },
    metrics: {
      linesOfCode: 5200,
      timeSpent: '3 meses',
    },
  },
  {
    id: 'invoice-gen',
    number: '#14',
    title: 'InvoiceGen',
    tagline: 'Sistema de facturación recurrente',
    description: 'Generador automático de facturas con envío programado.',
    businessModel: 'Sistema de facturación recurrente con cron jobs',
    status: 'in-progress',
    techStack: ['Vue 3', 'Sylex', 'LocalStack', 'EventBridge'],
    uiLibrary: 'PrimeVue',
    skills: ['Automation', 'Email Systems', 'Scheduling'],
    links: {
      folder: '/projects/invoice-gen/InvoiceGen',
      readme: '/projects/invoice-gen/InvoiceGen/README.md',
      decisions: '/projects/invoice-gen/InvoiceGen/DECISION_LOG.md',
      challenges: '/projects/invoice-gen/InvoiceGen/CHALLENGES.md',
      src: '/projects/invoice-gen/InvoiceGen/src',
      repo: 'https://github.com/carlos9-crypto/InvoiceGen',
    },
    metrics: {
      linesOfCode: 1800,
      timeSpent: '3 semanas (en progreso)',
    },
  },
  {
    id: 'auction-live',
    number: '#15',
    title: 'AuctionLive',
    tagline: 'Subastas en tiempo real',
    description: 'Plataforma de subastas con WebSockets para actualizaciones en tiempo real.',
    businessModel: 'Subastas en tiempo real con pujas automáticas',
    status: 'in-progress',
    techStack: ['React', 'FastAPI', 'Docker', 'Redis'],
    uiLibrary: 'Shadcn/ui',
    skills: ['WebSockets', 'Real-time', 'Concurrency'],
    links: {
      folder: '/projects/auction-live/AuctionLive',
      readme: '/projects/auction-live/AuctionLive/README.md',
      decisions: '/projects/auction-live/AuctionLive/DECISION_LOG.md',
      challenges: '/projects/auction-live/AuctionLive/CHALLENGES.md',
      src: '/projects/auction-live/AuctionLive/src',
      repo: 'https://github.com/carlos9-crypto/AuctionLive',
    },
    metrics: {
      linesOfCode: 2200,
      timeSpent: '4 semanas (en progreso)',
    },
  },
  {
    id: 'subs-manager',
    number: '#16',
    title: 'SubsManager',
    tagline: 'Gestión de suscripciones SaaS',
    description: 'Dashboard para gestionar todas tus suscripciones SaaS con alertas.',
    businessModel: 'Gestión de suscripciones SaaS con recordatorios',
    status: 'in-progress',
    techStack: ['Vue 3', 'Go', 'LocalStack', 'SES'],
    uiLibrary: 'Tailwind CSS',
    skills: ['SaaS', 'Subscription Management', 'Email Automation'],
    links: {
      folder: '/projects/subs-manager/SubsManager',
      readme: '/projects/subs-manager/SubsManager/README.md',      // ← Ruta a página, no archivo
      decisions: '/projects/subs-manager/SubsManager/DECISION_LOG.md', // ← Ruta a página
      challenges: '/projects/subs-manager/SubsManager/CHALLENGES.md', // ← Ruta a página
      src: '/projects/subs-manager/SubsManager/src',
      repo: 'https://github.com/carlos9-crypto/The_Change2/tree/main/projects/subs-manager', // ✅ URL correcta
    },
    metrics: {
      linesOfCode: 1500,
      timeSpent: '2 semanas (en progreso)',
    },
  },
];