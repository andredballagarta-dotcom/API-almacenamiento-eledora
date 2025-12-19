# 🏢 Sistema Eleodora - API REST

API REST para gestión de almacén de equipos informáticos.

##  Información del Proyecto

- **Evidencia:** GA7-220501096-AA5-EV03
- **Título:** Diseño y desarrollo de servicios web - proyecto
- **Autor:** Michael Steven Ramirez Herrera
- **Documento:** 1030638284
- **Ficha:** 2977494
- **Instructor:** Mauricio Miguel Martinez Muñoz
- **Programa:** Tecnólogo en Análisis y Desarrollo de Software
- **SENA** - Servicio Nacional de Aprendizaje

##  Descripción

Sistema de gestión de almacén que controla:
- Ingreso y salida de equipos
- Registro de clientes
- Estados de equipos (almacén, reparación, alistamiento, salida)
- Usuarios con diferentes roles y permisos
- Bitácoras de acciones del sistema

##  Tecnologías

- **Backend:** Node.js + Express.js
- **Base de Datos:** MySQL + Sequelize ORM
- **Autenticación:** JWT (JSON Web Tokens)
- **Seguridad:** Bcrypt para encriptación de contraseñas
- **Documentación:** Postman

##  Instalación

1. Clonar el repositorio
2. Instalar dependencias
3. Configurar variables de entorno (.env):
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=sistema_eleodora
DB_USER=root
DB_PASSWORD=tu_contraseña
JWT_SECRET=tu_clave_secreta
BCRYPT_ROUNDS=10
NODE_ENV=development

4. Crear base de datos en MySQL:
CREATE DATABASE sistema_eleodora CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

5. Ejecutar servidor:

##  Usuario por Defecto

Al iniciar por primera vez, se crea automáticamente:
- **Usuario:** admin
- **Contraseña:** admin123
- **Rol:** Administrador


##  Endpoints Principales

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/auth/me` - Usuario actual

### Usuarios
- `GET /api/usuarios` - Listar usuarios
- `POST /api/usuarios` - Crear usuario
- `PUT /api/usuarios/:id` - Actualizar usuario
- `DELETE /api/usuarios/:id` - Eliminar usuario

### Clientes
- `GET /api/clientes` - Listar clientes
- `POST /api/clientes` - Crear cliente
- `PUT /api/clientes/:id` - Actualizar cliente
- `DELETE /api/clientes/:id` - Eliminar cliente

### Equipos
- `GET /api/equipos` - Listar equipos
- `POST /api/equipos` - Crear equipo
- `PATCH /api/equipos/:id/estado` - Cambiar estado
- `GET /api/equipos/estadisticas` - Estadísticas

### Bitácoras
- `GET /api/bitacoras` - Ver historial de acciones


##  Seguridad

- Contraseñas encriptadas con bcrypt
- Autenticación JWT con expiración de 24h
- Validación de tokens en rutas protegidas
- Roles y permisos de usuario
- Bitácoras de todas las acciones

##  Requerimientos Funcionales Implementados

- **RF01:** Inicio de sesión ✅
- **RF02:** Ingresar equipos ✅
- **RF03:** Registros de usuarios ✅
- **RF04:** Gestionar clientes ✅
- **RF05:** Gestionar estados de equipos ✅
- **RF06:** Notificación de cambios (preparado para WebSockets)
- **RF07:** Gestionar bitácoras ✅
- **RF08:** Gestionar usuarios administrativos ✅

##  Licencia

Este proyecto es parte de una evidencia académica del SENA.

##  Autor

Michael Steven Ramirez Herrera - Ficha 2977494


