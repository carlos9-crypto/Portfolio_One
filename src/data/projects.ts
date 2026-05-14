export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  techStack: string[];
  skills: string[];
  links: {
    demo?: string;
    repo?: string;
    docs?: string;
  };
  metrics: {
    linesOfCode: number;
    timeSpent: string;
    performanceGain?: string;
  };
}

export const projects: Project[] = [
  {
    id: '009',
    title: 'MicroShop',
    tagline: 'Tienda de nicho con procesamiento de pagos simulado',
    description: 'E-commerce completo con carrito de compras, gestión de inventario y checkout simulado. Implementa patrones de diseño como Repository y Factory para mantener el código escalable y testeable.',
    status: 'completed',
    techStack: ['Vue 3', 'Sylex', 'LocalStack', 'DynamoDB', 'Tailwind CSS'],
    skills: ['Frontend', 'Backend', 'Cloud', 'Payment Integration'],
    links: {
      repo: 'https://github.com/carlos9-crypto/MicroShop',
    },
    metrics: {
      linesOfCode: 4500,
      timeSpent: '2 meses',
      performanceGain: '60% más rápido que soluciones tradicionales',
    },
  },
  {
    id: '010',
    title: 'CryptoDash',
    tagline: 'Dashboard de criptomonedas con alertas de precio en tiempo real',
    description: 'Panel de control para tracking de criptoactivos con notificaciones vía email cuando se alcanzan precios objetivo. Arquitectura event-driven con SNS para escalabilidad.',
    status: 'completed',
    techStack: ['React', 'Go', 'LocalStack', 'SNS', 'Shadcn/ui'],
    skills: ['Real-time Data', 'Event-Driven', 'Cloud Infrastructure'],
    links: {
      repo: 'https://github.com/carlos9-crypto/CryptoDash',
    },
    metrics: {
      linesOfCode: 3800,
      timeSpent: '6 semanas',
    },
  },
  {
    id: '011',
    title: 'PaySplit',
    tagline: 'App para dividir cuentas de restaurante entre amigos',
    description: 'PWA que permite dividir cuentas, calcular propinas y gestionar pagos compartidos. Funciona offline y sincroniza cuando hay conexión.',
    status: 'completed',
    techStack: ['PWA', 'FastAPI', 'Docker', 'PostgreSQL'],
    skills: ['Mobile-First', 'Offline-First', 'API Design'],
    links: {
      repo: 'https://github.com/carlos9-crypto/PaySplit',
    },
    metrics: {
      linesOfCode: 2800,
      timeSpent: '1 mes',
    },
  },
  {
    id: '012',
    title: 'InventoryEdge',
    tagline: 'Control de stock con alertas automáticas de reabastecimiento',
    description: 'Sistema de gestión de inventario con machine learning básico para predecir cuándo reordenar productos. Integración con SQS para procesamiento asíncrono de alertas.',
    status: 'completed',
    techStack: ['Vue 3', 'Flask', 'LocalStack', 'SQS', 'Material UI'],
    skills: ['Inventory Management', 'Queue Systems', 'Predictive Analytics'],
    links: {
      repo: 'https://github.com/carlos9-crypto/InventoryEdge',
    },
    metrics: {
      linesOfCode: 3500,
      timeSpent: '2 meses',
      performanceGain: '80% reducción en stock-outs',
    },
  },
  {
    id: '013',
    title: 'GiftCard Hub',
    tagline: 'Marketplace de tarjetas de regalo digitales',
    description: 'Plataforma para comprar, vender e intercambiar gift cards digitales. Implementa verificación de saldo y sistema de reputación de vendedores.',
    status: 'completed',
    techStack: ['React', 'Go', 'LocalStack', 'S3', 'Tailwind CSS'],
    skills: ['Marketplace', 'Security', 'Cloud Storage'],
    links: {
      repo: 'https://github.com/carlos9-crypto/GiftCardHub',
    },
    metrics: {
      linesOfCode: 5200,
      timeSpent: '3 meses',
    },
  },
  {
    id: '014',
    title: 'InvoiceGen',
    tagline: 'Sistema de facturación recurrente con cron jobs',
    description: 'Generador automático de facturas con envío programado vía SES. Soporta múltiples plantillas y personalización por cliente.',
    status: 'in-progress',
    techStack: ['Vue 3', 'Sylex', 'LocalStack', 'EventBridge', 'PrimeVue'],
    skills: ['Automation', 'Email Systems', 'Scheduling'],
    links: {
      repo: 'https://github.com/carlos9-crypto/InvoiceGen',
    },
    metrics: {
      linesOfCode: 1800,
      timeSpent: '3 semanas (en progreso)',
    },
  },
  {
    id: '015',
    title: 'AuctionLive',
    tagline: 'Subastas en tiempo real con pujas automáticas',
    description: 'Plataforma de subastas con WebSockets para actualizaciones en tiempo real. Sistema de bidding automático y notificaciones push.',
    status: 'in-progress',
    techStack: ['React', 'FastAPI', 'Docker', 'Redis', 'Shadcn/ui'],
    skills: ['WebSockets', 'Real-time', 'Concurrency'],
    links: {
      repo: 'https://github.com/carlos9-crypto/AuctionLive',
    },
    metrics: {
      linesOfCode: 2200,
      timeSpent: '4 semanas (en progreso)',
    },
  },
  {
    id: '016',
    title: 'SubsManager',
    tagline: 'Gestión de suscripciones SaaS con recordatorios',
    description: 'Dashboard para跟踪 todas tus suscripciones SaaS con alertas de renovación y análisis de gasto mensual.',
    status: 'in-progress',
    techStack: ['Vue 3', 'Go', 'LocalStack', 'SES', 'Tailwind CSS'],
    skills: ['SaaS', 'Subscription Management', 'Email Automation'],
    links: {
      repo: 'https://github.com/carlos9-crypto/SubsManager',
    },
    metrics: {
      linesOfCode: 1500,
      timeSpent: '2 semanas (en progreso)',
    },
  },
];