# 🏭 InventoryEdge

**Sistema de Gestión de Inventario con Alertas Automáticas**

[![CI Pipeline](https://github.com/yourusername/inventory-edge/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/inventory-edge/actions)
[![Coverage](https://codecov.io/gh/yourusername/inventory-edge/branch/main/graph/badge.svg)](https://codecov.io/gh/yourusername/inventory-edge)
[![Code Quality](https://img.shields.io/codefactor/grade/github/yourusername/inventory-edge)](https://www.codefactor.io/repository/github/yourusername/inventory-edge)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## 🚀 Características

- ✅ **Clean Architecture + DDD** - Arquitectura enterprise escalable
- ✅ **Event-Driven** - Alertas asíncronas con SQS
- ✅ **Type-Safe** - TypeScript estricto + Python type hints
- ✅ **Testing Completo** - 90%+ coverage en todos los niveles
- ✅ **Security-First** - JWT, RBAC, rate limiting, encryption
- ✅ **Performance** - Lighthouse 95+, caching multi-nivel
- ✅ **Accessibility** - WCAG 2.1 AA compliant
- ✅ **i18n Ready** - Español/Inglés desde día 1
- ✅ **PWA** - Instalable, offline-first
- ✅ **Real-time** - WebSockets para alertas instantáneas

## 📋 Requisitos

- Docker & Docker Compose
- Python 3.11+
- Node.js 20+
- Make (opcional pero recomendado)

## 🏁 Inicio Rápido

```bash
# Clonar repositorio
git clone https://github.com/yourusername/inventory-edge.git
cd inventory-edge

# Copiar variables de entorno
cp .env.example .env

# Iniciar todo el stack
make dev

# Acceder a:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:8000
# - LocalStack: http://localhost:4566