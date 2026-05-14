# 🧠 Decision Log - InventoryEdge

## ADR-001: SQS para Alertas Asíncronas

**Fecha:** 2024-03-15 | **Estado:** ✅ Aceptada

### Contexto
Necesitábamos procesamiento asíncrono de alertas de stock bajo.

### Opciones
| Opción | Pros | Contras | Score |
|--------|------|---------|-------|
| **SQS** | Escalable, desacoplado | Costo | 8/10 |
| Cron Jobs | Simple | No escala | 6/10 |

### Decisión
**SQS** por escalabilidad y desacoplamiento.

> "Las colas son esenciales para sistemas de alertas"