# Proyecto Final DevOps — ITLA 2026-C-3

**Aplicación web de gestión de tareas con Node.js, Express, MongoDB Atlas, Docker y GitHub Actions.**

## 1. Descripción del proyecto

Este proyecto consiste en una aplicación web para gestionar una lista de tareas. Cuenta con un frontend desarrollado con HTML, CSS y JavaScript, y una API REST construida con Node.js y Express.

La información se almacena en MongoDB Atlas. El proyecto también incorpora pruebas automatizadas, análisis estático, métricas, registros de actividad, contenedores Docker y un pipeline CI/CD con GitHub Actions.

**Repositorio GitHub:** https://github.com/AlanAlmonte/-proyecto-final-devops-itla

## 2. Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Node.js | Entorno de ejecución |
| Express | Desarrollo de la API REST |
| MongoDB Atlas | Base de datos en la nube |
| Mongoose | Conexión y modelado de datos |
| HTML, CSS y JavaScript | Interfaz web |
| Jest | Pruebas automatizadas |
| Supertest | Pruebas de endpoints |
| Docker | Contenerización de la aplicación |
| Git y GitHub | Control de versiones |
| GitHub Actions | Automatización CI/CD |
| GitHub Pages | Publicación del frontend |

## 3. Estructura del proyecto

```text
plantilla-devops-itla/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
│   └── index.html
├── src/
│   ├── models/
│   │   └── Tarea.js
│   ├── app.js
│   └── server.js
├── tests/
│   └── app.test.js
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## 4. Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js 20 o superior.
- npm.
- Git.
- Una cuenta de MongoDB Atlas con una base de datos configurada.
- Docker Desktop, si se desea ejecutar mediante contenedores.

## 5. Configuración e instalación

Clonar el repositorio:

```bash
git clone https://github.com/AlanAlmonte/-proyecto-final-devops-itla.git
cd -proyecto-final-devops-itla
```

Instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000
MONGODB_URI=mongodb+srv://USUARIO:CONTRASENA@CLUSTER/devops_itla
MONGODB_TEST_URI=mongodb+srv://USUARIO:CONTRASENA@CLUSTER/devops_itla_test
```

Sustituir los valores de ejemplo por las cadenas de conexión correspondientes de MongoDB Atlas. No compartir estas credenciales ni subir el archivo `.env` a GitHub.

## 6. Ejecución de la aplicación

Iniciar el servidor:

```bash
npm start
```

La aplicación estará disponible en:

```text
http://localhost:3000
```

La API se conecta a MongoDB Atlas al iniciar el servidor.

## 7. Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/health` | Comprueba el estado del servicio |
| GET | `/metrics` | Consulta las métricas de la aplicación |
| GET | `/api/tareas` | Obtiene todas las tareas |
| POST | `/api/tareas` | Crea una tarea |
| PATCH | `/api/tareas/:id` | Cambia el estado de una tarea |
| DELETE | `/api/tareas/:id` | Elimina una tarea |

### Ejemplo para crear una tarea

Solicitud:

```http
POST /api/tareas
Content-Type: application/json
```

Cuerpo:

```json
{
  "titulo": "Completar proyecto DevOps"
}
```

## 8. Pruebas automatizadas

El proyecto utiliza Jest y Supertest para comprobar el funcionamiento de la API.

Ejecutar las pruebas:

```bash
npm test
```

Las pruebas utilizan una base de datos separada, configurada mediante `MONGODB_TEST_URI`, para evitar modificar los datos de la aplicación principal.

Se implementaron 9 pruebas automatizadas que verifican:

- Estado del servicio.
- Creación de tareas.
- Validación de títulos obligatorios.
- Actualización del estado de una tarea.
- Manejo de tareas inexistentes.
- Consulta de métricas.
- Eliminación de tareas.
- Validación de títulos con más de 100 caracteres.

**Resultado comprobado localmente:** 9 de 9 pruebas aprobadas.

## 9. Análisis estático

Ejecutar:

```bash
npm run lint
```

Este comando comprueba la sintaxis de los archivos principales del servidor y la aplicación.

## 10. Docker

El proyecto incluye un Dockerfile que permite construir una imagen de producción utilizando Node.js 20 Alpine.

Construir la imagen:

```bash
docker build -t devops-itla:1.0 .
```

Ejecutar el contenedor:

```bash
docker run -d --name devops-itla-app -p 3000:3000 --env-file .env devops-itla:1.0
```

Consultar los contenedores activos:

```bash
docker ps
```

Consultar los registros:

```bash
docker logs devops-itla-app
```

Comprobar el estado del servicio:

```text
http://localhost:3000/health
```

El Dockerfile incluye un healthcheck para verificar que la aplicación esté respondiendo.

## 11. Integración y entrega continua (CI/CD)

El pipeline está definido en:

```text
.github/workflows/ci.yml
```

Se ejecuta automáticamente cuando se realizan cambios en la rama `main` o se crea un Pull Request dirigido a esa rama.

El pipeline realiza las siguientes etapas:

1. **Checkout:** obtiene el código fuente del repositorio.
2. **Configuración de Node.js:** prepara el entorno de ejecución.
3. **Instalación:** instala las dependencias mediante `npm ci`.
4. **Análisis estático:** ejecuta `npm run lint`.
5. **Pruebas automatizadas:** ejecuta `npm test` con cobertura.
6. **Construcción Docker:** genera la imagen de la aplicación.
7. **Despliegue:** publica los archivos de la carpeta `public` mediante GitHub Pages.

### Configuración de GitHub

El repositorio utiliza un secreto de Actions llamado:

```text
MONGODB_TEST_URI
```

Este secreto contiene la conexión a la base de datos de pruebas de MongoDB Atlas. Se configura desde:

**Settings → Secrets and variables → Actions.**

La fuente de publicación de GitHub Pages se configura en:

**Settings → Pages → Source → GitHub Actions.**

### Repositorio y publicación

- Repositorio: https://github.com/AlanAlmonte/-proyecto-final-devops-itla
- Página publicada: https://alanalmonte.github.io/-proyecto-final-devops-itla/

GitHub Pages publica la versión estática del frontend. El servidor Express y la API no se ejecutan en GitHub Pages; para utilizar la aplicación completa se debe iniciar el servidor o ejecutar el contenedor Docker.

## 12. Monitoreo

La aplicación incorpora un endpoint de métricas:

```text
http://localhost:3000/metrics
```

Este endpoint proporciona información sobre:

- `solicitudes`: cantidad de solicitudes recibidas.
- `errores`: cantidad de respuestas con errores HTTP 500 o superiores.
- `tareas`: cantidad de tareas almacenadas.
- `segundosActivo`: tiempo que lleva funcionando el servidor.

Además, la aplicación genera registros JSON con información sobre el método HTTP, la ruta, el código de respuesta y el tiempo de procesamiento.

Estas funcionalidades permiten observar el comportamiento básico del servicio y facilitan la detección de problemas.

## 13. Seguridad y buenas prácticas

- Las credenciales de MongoDB se almacenan en variables de entorno.
- El archivo `.env` está excluido del control de versiones mediante `.gitignore`.
- Docker utiliza un usuario sin privilegios de administrador.
- Las pruebas automatizadas utilizan una base de datos independiente.
- Las dependencias de producción se instalan mediante `npm ci --omit=dev` al construir la imagen Docker.

## 14. Conclusión

Con este proyecto se aplicaron conceptos fundamentales de DevOps mediante la integración de desarrollo, pruebas, automatización, contenerización, despliegue y monitoreo.

La implementación permite automatizar la validación del código, construir una imagen Docker y publicar el frontend mediante GitHub Actions, manteniendo la persistencia de datos con MongoDB Atlas.