# 🧠 Decision Log - MicroShop

## ADR-001: Elección de Vue 3 sobre React

**Fecha:** 2024-01-15  
**Estado:** ✅ Aceptada  
**Impacto:** Alto

### Contexto

Necesitábamos un framework frontend reactivo con buena performance para el e-commerce.

### Opciones Consideradas

| Opción | Pros | Contras | Score |
|--------|------|---------|-------|
| **Vue 3** | Curva suave, performance, Composition API | Ecosistema más pequeño | 8/10 |
| React | Ecosistema grande, popular | Curva más pronunciada | 7/10 |
| Svelte | Muy ligero, simple | Ecosistema muy pequeño | 6/10 |

### Decisión

**Elegimos Vue 3** porque:
1. Composition API permite mejor organización del código
2. Performance excelente para e-commerce
3. Curva de aprendizaje más suave

### Consecuencias

#### ✅ Positivas
- Desarrollo 30% más rápido
- Código más mantenible
- Bundle size 20% menor

#### ⚠️ Tradeoffs
- Menos librerías de terceros
- Menos desarrolladores disponibles

### Lección Aprendida

> "Vue 3 fue la decisión correcta para este tipo de proyecto"

---

## ADR-002: DynamoDB sobre PostgreSQL

**Fecha:** 2024-01-20  
**Estado:** ✅ Aceptada

### Contexto

Necesitábamos una base de datos escalable para el catálogo de productos.

### Decisión

**DynamoDB** por:
- Escalabilidad automática
- Modelo serverless
- Costo basado en uso

### Lección

> "Para e-commerce con catálogo grande, NoSQL es mejor opción"