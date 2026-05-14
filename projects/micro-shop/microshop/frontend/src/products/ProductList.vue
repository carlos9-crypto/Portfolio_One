<template>
  <div class="space-y-6">
    <!-- Filtros -->
    <div class="flex flex-wrap gap-3 items-center">
      <input 
        v-model="searchQuery"
        type="text" 
        placeholder="🔍 Buscar productos..."
        class="flex-1 min-w-[200px] px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 outline-none transition"
      />
      
      <select 
        v-model="selectedCategory"
        class="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 outline-none"
      >
        <option value="">Todas las categorías</option>
        <option value="electronics">📱 Electrónica</option>
        <option value="lifestyle">🌿 Lifestyle</option>
        <option value="fitness">💪 Fitness</option>
      </select>
      
      <button 
        @click="fetchProducts"
        class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200"
      >
        🔄 Actualizar
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 6" :key="i" class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 animate-pulse">
        <div class="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
      </div>
    </div>

    <!-- Productos -->
    <div v-else-if="products.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="product in products" 
        :key="product.id"
        class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300"
      >
        <div class="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
          <span class="text-4xl">📦</span>
        </div>
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2">
          {{ product.name }}
        </h3>
        <p class="text-gray-600 dark:text-gray-300 text-sm mb-3">
          {{ product.description }}
        </p>
        <div class="flex justify-between items-center">
          <span class="text-2xl font-bold text-blue-600">
            ${{ product.price }}
          </span>
          <button 
            @click="addToCart(product)"
            class="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            🛒 Agregar
          </button>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="!loading" class="text-center py-12">
      <div class="text-6xl mb-4">🔍</div>
      <h3 class="text-xl font-semibold text-gray-700 dark:text-gray-300">
        No se encontraron productos
      </h3>
      <p class="text-gray-500 dark:text-gray-400 mt-2">
        Intenta con otros filtros
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
}

const products = ref<Product[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedCategory = ref('');

const fetchProducts = async () => {
  loading.value = true;
  try {
    // TODO: Conectar con API real
    // Simulamos datos por ahora
    products.value = [
      {
        id: '1',
        name: 'Wireless Earbuds Pro',
        description: 'Auriculares inalámbricos con cancelación de ruido',
        price: 129.99,
        category: 'electronics',
        stock: 50
      },
      {
        id: '2',
        name: 'Smart Watch Ultra',
        description: 'Reloj inteligente con GPS y monitor cardíaco',
        price: 299.99,
        category: 'electronics',
        stock: 30
      },
      {
        id: '3',
        name: 'Eco Water Bottle',
        description: 'Botella térmica de acero inoxidable',
        price: 34.99,
        category: 'lifestyle',
        stock: 100
      }
    ];
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    loading.value = false;
  }
};

const addToCart = (product: Product) => {
  console.log('Add to cart:', product);
  alert(`✅ ${product.name} agregado al carrito`);
};

onMounted(fetchProducts);
</script>