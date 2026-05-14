# 🧠 Decision Log - AuctionLive

## ADR-001: Redis para Pub/Sub en Tiempo Real

**Fecha:** 2024-05-15 | **Estado:** ✅ Aceptada

### Contexto
Necesitábamos baja latencia para pujas en tiempo real.

### Opciones
| Opción | Pros | Contras | Score |
|--------|------|---------|-------|
| **Redis** | Baja latencia, pub/sub | In-memory | 9/10 |
| PostgreSQL | Persistente | Mayor latencia | 6/10 |

### Decisión
**Redis** por velocidad y características de pub/sub.

> "Redis es ideal para tiempo real y caching"