<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
    <div class="container mx-auto px-6 py-12">
      <h1 class="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        🛒 MicroShop 2.0
      </h1>
      
      <div class="text-center mb-12">
        <p class="text-xl text-gray-700">¡Aplicación funcionando correctamente!</p>
        <p class="text-gray-500 mt-2">Backend: {{ backendStatus }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="text-4xl mb-3">✅</div>
          <h3 class="font-semibold text-gray-800 mb-2">Backend</h3>
          <p class="text-sm text-gray-600">http://localhost:3000</p>
        </div>
        
        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="text-4xl mb-3">🎨</div>
          <h3 class="font-semibold text-gray-800 mb-2">Frontend</h3>
          <p class="text-sm text-gray-600">Vue 3 + Vite</p>
        </div>
        
        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="text-4xl mb-3">🚀</div>
          <h3 class="font-semibold text-gray-800 mb-2">Estado</h3>
          <p class="text-sm text-green-600">¡En línea!</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const backendStatus = ref('Conectando...');

onMounted(async () => {
  try {
    const response = await fetch('http://localhost:3000/health');
    const data = await response.json();
    backendStatus.value = `✅ ${data.status}`;
  } catch (error) {
    backendStatus.value = '❌ Sin conexión';
  }
});
</script>