# 🧠 Decision Log - GiftCard Hub

## ADR-001: S3 para Almacenamiento de Imágenes

**Fecha:** 2024-04-01 | **Estado:** ✅ Aceptada

### Contexto
Necesitábamos almacenamiento escalable para imágenes de gift cards.

### Opciones
| Opción | Pros | Contras | Score |
|--------|------|---------|-------|
| **S3** | Escalable, barato | Configuración | 9/10 |
| Disco Local | Simple | No escala | 5/10 |

### Decisión
**S3** por escalabilidad y durabilidad.

> "S3 es el estándar para almacenamiento de assets"