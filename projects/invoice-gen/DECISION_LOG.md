# 🧠 Decision Log - InvoiceGen

## ADR-001: EventBridge para Scheduling

**Fecha:** 2024-05-01 | **Estado:** ✅ Aceptada

### Contexto
Necesitábamos scheduling robusto para facturación recurrente.

### Opciones
| Opción | Pros | Contras | Score |
|--------|------|---------|-------|
| **EventBridge** | Serverless, confiable | Vendor lock-in | 8/10 |
| Cron Local | Simple | No escala | 5/10 |

### Decisión
**EventBridge** por confiabilidad y serverless.

> "El scheduling serverless simplifica la infraestructura"