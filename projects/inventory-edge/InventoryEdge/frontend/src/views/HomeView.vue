<template>
  <v-container class="text-center mt-10">
    <h1>¡Bienvenido a InventoryEdge!</h1>
    <p class="text-h5 mt-4">Tu sistema de gestión de inventarios está listo.</p>
    
    <v-btn color="success" size="large" class="mt-6" @click="testConnection">
      Probar Conexión al Backend
    </v-btn>

    <v-alert
      v-if="status"
      :type="statusType"
      class="mt-4"
      border="start"
    >
      {{ statusMessage }}
    </v-alert>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const status = ref(null)
const statusType = ref('info')
const statusMessage = ref('')

const testConnection = async () => {
  status.value = 'loading'
  statusType.value = 'info'
  statusMessage.value = 'Conectando...'

  try {
    const response = await axios.get('/api/health')
    status.value = true
    statusType.value = 'success'
    statusMessage.value = `✅ Conexión exitosa: ${response.data.status}`
  } catch (error) {
    status.value = true
    statusType.value = 'error'
    statusMessage.value = '❌ Error conectando con el backend'
  }
}
</script>