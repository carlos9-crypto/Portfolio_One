<template>
  <v-container>
    <div class="d-flex justify-space-between align-center mb-6">
      <h1>📦 Gestión de Productos</h1>
      <v-btn color="primary" @click="openDialog()">
        <v-icon start>mdi-plus</v-icon>
        Nuevo Producto
      </v-btn>
    </div>

    <!-- Alerta de stock bajo -->
    <v-alert
      v-if="store.lowStockProducts.length > 0"
      type="warning"
      variant="tonal"
      class="mb-4"
      border="start"
    >
      <strong>⚠️ {{ store.lowStockProducts.length }} producto(s) con stock bajo</strong>
    </v-alert>

    <!-- Tabla de productos -->
    <v-card v-if="store.products.length > 0">
      <v-table>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Punto de Reorden</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in store.products" :key="product.id">
            <td>{{ product.sku }}</td>
            <td>{{ product.name }}</td>
            <td>${{ product.price.toFixed(2) }}</td>
            <td>
              <v-chip
                :color="getStockColor(product)"
                size="small"
              >
                {{ product.stock_quantity }}
              </v-chip>
            </td>
            <td>{{ product.reorder_point }}</td>
            <td>
              <v-chip
                :color="product.stock_quantity <= product.reorder_point ? 'error' : 'success'"
                size="small"
              >
                {{ product.stock_quantity <= product.reorder_point ? 'Bajo Stock' : 'Disponible' }}
              </v-chip>
            </td>
            <td>
              <v-btn icon size="small" color="warning" class="mr-2" @click="openStockDialog(product)">
                <v-icon>mdi-package-variant</v-icon>
              </v-btn>
              <v-btn icon size="small" color="info" class="mr-2" @click="editProduct(product)">
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
              <v-btn icon size="small" color="error" @click="confirmDelete(product)">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-alert v-else type="info" class="mt-4">
      No hay productos registrados. ¡Crea el primero!
    </v-alert>

    <!-- Diálogo para crear/editar producto -->
    <v-dialog v-model="dialog" max-width="600">
      <v-card>
        <v-card-title>
          <span class="text-h5">{{ isEditing ? 'Editar' : 'Nuevo' }} Producto</span>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="formValid">
            <v-text-field
              v-model="form.sku"
              label="SKU"
              :rules="[v => !!v || 'SKU es requerido']"
              required
            />
            <v-text-field
              v-model="form.name"
              label="Nombre"
              :rules="[v => !!v || 'Nombre es requerido']"
              required
            />
            <v-text-field
              v-model.number="form.price"
              label="Precio"
              type="number"
              :rules="[v => v > 0 || 'Precio debe ser mayor a 0']"
              required
            />
            <v-text-field
              v-model.number="form.stock_quantity"
              label="Cantidad Inicial"
              type="number"
              :rules="[v => v >= 0 || 'No puede ser negativo']"
            />
            <v-text-field
              v-model.number="form.reorder_point"
              label="Punto de Reorden"
              type="number"
              :rules="[v => v >= 0 || 'No puede ser negativo']"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="closeDialog">Cancelar</v-btn>
          <v-btn color="primary" :loading="store.loading" @click="saveProduct">
            Guardar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Diálogo para actualizar stock -->
    <v-dialog v-model="stockDialog" max-width="400">
      <v-card>
        <v-card-title>
          <span class="text-h5">Actualizar Stock</span>
        </v-card-title>
        <v-card-text>
          <p class="mb-4">Producto: <strong>{{ selectedProduct?.name }}</strong></p>
          <p class="mb-4">Stock actual: <strong>{{ selectedProduct?.stock_quantity }}</strong></p>
          <v-text-field
            v-model.number="stockChange"
            label="Cantidad (negativo para restar, positivo para sumar)"
            type="number"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="stockDialog = false">Cancelar</v-btn>
          <v-btn color="primary" :loading="store.loading" @click="updateProductStock">
            Actualizar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useProductsStore } from '../stores/products'

const store = useProductsStore()
const dialog = ref(false)
const stockDialog = ref(false)
const isEditing = ref(false)
const editingProductId = ref(null)
const formValid = ref(false)
const stockChange = ref(0)
const selectedProduct = ref(null)

const form = ref({
  sku: '',
  name: '',
  price: 0,
  stock_quantity: 0,
  reorder_point: 10,
})

onMounted(() => {
  store.fetchProducts()
})

const getStockColor = (product) => {
  if (product.stock_quantity <= product.reorder_point) return 'error'
  if (product.stock_quantity <= product.reorder_point * 2) return 'warning'
  return 'success'
}

const openDialog = () => {
  resetForm()
  isEditing.value = false
  editingProductId.value = null
  dialog.value = true
}

const editProduct = (product) => {
  isEditing.value = true
  editingProductId.value = product.id
  form.value = { ...product }
  dialog.value = true
}

const closeDialog = () => {
  dialog.value = false
  resetForm()
}

const saveProduct = async () => {
  if (!formValid.value) return

  try {
    if (isEditing.value) {
      await store.updateProduct(editingProductId.value, form.value)
    } else {
      await store.createProduct(form.value)
    }
    closeDialog()
  } catch (error) {
    alert(error.message)
  }
}

const confirmDelete = async (product) => {
  if (confirm(`¿Estás seguro de eliminar "${product.name}"?`)) {
    try {
      await store.deleteProduct(product.id)
    } catch (error) {
      alert(error.message)
    }
  }
}

const openStockDialog = (product) => {
  selectedProduct.value = product
  stockChange.value = 0
  stockDialog.value = true
}

const updateProductStock = async () => {
  try {
    await store.updateStock(selectedProduct.value.id, stockChange.value)
    stockDialog.value = false
  } catch (error) {
    alert(error.message)
  }
}

const resetForm = () => {
  form.value = {
    sku: '',
    name: '',
    price: 0,
    stock_quantity: 0,
    reorder_point: 10,
  }
}
</script>