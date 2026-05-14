# 🧠 Decision Log - CryptoDash

## ADR-001: Go sobre Node.js para Backend

**Fecha:** 2024-02-01 | **Estado:** ✅ Aceptada

### Contexto
Necesitábamos alta concurrencia para streaming de precios de cripto.

### Opciones
| Opción | Pros | Contras | Score |
|--------|------|---------|-------|
| **Go** | Concurrencia nativa, performance | Curva aprendizaje | 9/10 |
| Node.js | Ecosistema grande | Menor performance | 7/10 |

### Decisión
**Go** por goroutines y eficiencia en tiempo real.

> "Go fue perfecto para el streaming de datos en tiempo real"