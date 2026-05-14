# 🧗 Challenges Superados - MicroShop

## Reto #1: Carrito de Compras Persistente

**📅 Fecha:** 2024-02-01  
**🔥 Severidad:** Alto  
**⏱️ Tiempo:** 8 horas

### El Problema

El carrito se perdía al recargar la página, causando abandono de compras.

### Solución

Implementamos persistencia en localStorage + sincronización con backend:

```javascript
// localStorage + sync
useEffect(() => {
  const saved = localStorage.getItem('cart');
  if (saved) setCart(JSON.parse(saved));
}, []);

useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cart));
  syncWithBackend(cart);
}, [cart]);