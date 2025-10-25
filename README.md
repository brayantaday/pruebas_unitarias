# 🚀 Express API + Tests

> API REST minimalista con Express, Morgan y pruebas unitarias

## ⚡ Quick Start

```bash
npm install
npm start
```

## 🧪 Testing

```bash
npm test
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/users` | Obtener todos los usuarios |
| `GET` | `/users/:id` | Obtener usuario por ID |
| `POST` | `/users` | Crear nuevo usuario |

## 📁 Estructura

```
src/
├── app.js           # App principal
└── routes/
    └── user.js      # Rutas de usuarios
tests/
└── api.test.js      # 5 pruebas unitarias
```

## 🛠️ Stack

- **Node.js** + **Express.js**
- **Morgan** (logging)
- **Mocha** + **Supertest** (testing)

## 📋 Ejemplo de uso

```bash
# Obtener usuarios
curl http://localhost:3003/users

# Crear usuario
curl -X POST http://localhost:3003/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan","email":"juan@test.com"}'
```

---
*Desarrollado con ❤️ para aprender testing*
