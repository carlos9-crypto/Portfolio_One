import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify' // ← Importante: Importar Vuetify

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify) // ← Importante: Registrar Vuetify

app.mount('#app')