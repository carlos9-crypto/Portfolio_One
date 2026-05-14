# 🚀 CryptoDash

Dashboard de criptomonedas con alertas de precio vía email usando React + Go + LocalStack SNS.

## 📋 Características

- ✅ Visualización de precios de criptomonedas en tiempo real
- ✅ Alertas configurables por email (cuando el precio sube/baja)
- ✅ Notificaciones vía AWS SNS (simulado con LocalStack)
- ✅ Interfaz moderna con Shadcn/ui + Tailwind CSS
- ✅ Backend en Go con arquitectura limpia
- ✅ Contenerizado con Docker
- ✅ Validaciones completas de datos

## 🛠️ Requisitos

- Docker & Docker Compose
- Go 1.21+ (para desarrollo local)
- Node.js 20+ (para desarrollo local)

##  Inicio Rápido

```bash
# Clonar repositorio
git clone https://github.com/tuusuario/cryptodash.git
cd cryptodash

# Iniciar todos los servicios
docker-compose up -d

# Acceder a la aplicación
# Frontend: http://localhost:3000
# Backend API: http://localhost:8080
# LocalStack: http://localhost:4566