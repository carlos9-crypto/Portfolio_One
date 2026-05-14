# 🧠 Decision Log - SubsManager

## ADR-001: SES para Email Notifications

**Fecha:** 2024-06-01 | **Estado:** ✅ Aceptada

### Contexto
Necesitábamos envío confiable de emails de recordatorio.

### Opciones
| Opción | Pros | Contras | Score |
|--------|------|---------|-------|
| **SES** | Barato, confiable | Configuración DNS | 8/10 |
| SendGrid | Fácil | Más caro | 7/10 |

### Decisión
**SES** por costo y confiabilidad de AWS.

> "SES es suficiente para notificaciones transaccionales"