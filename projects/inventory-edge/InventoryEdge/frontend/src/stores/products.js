import { defineStore } from 'pinia'
import axios from 'axios'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
    error: null,
  }),

  getters: {
    lowStockProducts: (state) => {
      return state.products.filter(p => p.stock_quantity <= p.reorder_point)
    },
    totalProducts: (state) => state.products.length,
  },

  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        // ✅ CORRECCIÓN: Agregado '/v1' a la ruta
        const response = await axios.get('/api/v1/products/')
        this.products = response.data
      } catch (error) {
        this.error = 'Error al cargar productos'
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    async createProduct(productData) {
      this.loading = true
      this.error = null
      try {
        // ✅ CORRECCIÓN: Agregado '/v1' a la ruta
        const response = await axios.post('/api/v1/products/', productData)
        this.products.push(response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.error || 'Error al crear producto'
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateStock(productId, quantityChange) {
      this.loading = true
      this.error = null
      try {
        // ✅ CORRECCIÓN: Agregado '/v1' a la ruta
        const response = await axios.patch(`/api/v1/products/${productId}/stock`, {
          quantity_change: quantityChange
        })
        const index = this.products.findIndex(p => p.id === productId)
        if (index !== -1) {
          this.products[index] = response.data.product
        }
        return response.data
      } catch (error) {
        this.error = error.response?.data?.error || 'Error al actualizar stock'
        throw error
      } finally {
        this.loading = false
      }
    },

        async updateProduct(productId, productData) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.put(`/api/v1/products/${productId}`, productData)
        const index = this.products.findIndex(p => p.id === productId)
        if (index !== -1) {
          this.products[index] = response.data
        }
        return response.data
      } catch (error) {
        this.error = error.response?.data?.error || 'Error al actualizar producto'
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteProduct(productId) {
      this.loading = true
      this.error = null
      try {
        // ✅ CORRECCIÓN: Agregado '/v1' a la ruta
        await axios.delete(`/api/v1/products/${productId}`)
        this.products = this.products.filter(p => p.id !== productId)
      } catch (error) {
        this.error = 'Error al eliminar producto'
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})


