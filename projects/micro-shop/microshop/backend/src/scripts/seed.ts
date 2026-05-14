import { productService } from '../services/productService.js';
import { logger } from '../utils/logger.js';

const sampleProducts = [
  {
    name: 'Wireless Earbuds Pro',
    description: 'Auriculares inalámbricos con cancelación de ruido activa',
    price: 129.99,
    category: 'electronics',
    stock: 50,
    imageUrl: 'https://picsum.photos/seed/earbuds/400/400',
    tags: ['audio', 'wireless', 'premium']
  },
  {
    name: 'Smart Watch Ultra',
    description: 'Reloj inteligente con GPS, monitor cardíaco y batería de 7 días',
    price: 299.99,
    category: 'electronics',
    stock: 30,
    imageUrl: 'https://picsum.photos/seed/watch/400/400',
    tags: ['wearable', 'fitness', 'smart']
  },
  {
    name: 'Eco Water Bottle',
    description: 'Botella térmica de acero inoxidable, mantiene frío 24h / calor 12h',
    price: 34.99,
    category: 'lifestyle',
    stock: 100,
    imageUrl: 'https://picsum.photos/seed/bottle/400/400',
    tags: ['eco', 'hydration', 'travel']
  },
  {
    name: 'Mechanical Keyboard RGB',
    description: 'Teclado mecánico gaming con switches Cherry MX y RGB personalizable',
    price: 159.99,
    category: 'electronics',
    stock: 25,
    imageUrl: 'https://picsum.photos/seed/keyboard/400/400',
    tags: ['gaming', 'mechanical', 'rgb']
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Esterilla de yoga antideslizante, 6mm de grosor, ecológica',
    price: 49.99,
    category: 'fitness',
    stock: 75,
    imageUrl: 'https://picsum.photos/seed/yoga/400/400',
    tags: ['fitness', 'yoga', 'eco']
  }
];

const seedDatabase = async () => {
  try {
    logger.info('🌱 Starting database seed...');
    
    for (const product of sampleProducts) {
      await productService.createProduct(product);
      logger.info(`✅ Seeded: ${product.name}`);
    }
    
    logger.info('🎉 Database seeding completed!');
    process.exit(0);
  } catch (error) {
    logger.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seedDatabase();