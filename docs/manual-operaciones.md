# Manual de Operaciones — Proyecto Final DevOps

**Institución:** Instituto Tecnológico de las Américas (ITLA)  
**Período:** 2026-C-3  
**Proyecto:** Aplicación web de gestión de tareas  
**Tecnologías:** Node.js, Express, MongoDB Atlas, Docker y GitHub Actions.

## 1. Objetivo

Este manual describe los procedimientos necesarios para iniciar, detener, supervisar y solucionar problemas básicos de la aplicación de gestión de tareas.

## 2. Requisitos para operar la aplicación

- Node.js 20 o superior.
- npm.
- Docker Desktop.
- Acceso a MongoDB Atlas.
- Archivo `.env` configurado correctamente.

**Repositorio GitHub:** https://github.com/AlanAlmonte/-proyecto-final-devops-itla

## 3. Iniciar la aplicación localmente

1. Abrir una terminal en la carpeta raíz del proyecto.
2. Comprobar que existe el archivo `.env` con las variables de conexión.
3. Instalar las dependencias si todavía no están instaladas:

```bash
npm install
```

4. Iniciar el servidor:

```bash
npm start
```

El servidor debe mostrar un mensaje de conexión exitosa a MongoDB y comenzar a escuchar en el puerto 3000.

La aplicación estará disponible en:

`http://localhost:3000`

Para detener el servidor local se utiliza `Ctrl + C` en la terminal.

## 4. Operaciones con Docker

El proyecto cuenta con un Dockerfile para construir y ejecutar la aplicación en un contenedor.

### Construir la imagen

```bash
docker build -t devops-itla:1.0 .
```

### Iniciar el contenedor

```bash
docker run -d --name devops-itla-app -p 3000:3000 --env-file .env devops-itla:1.0
```

### Consultar los contenedores activos

```bash
docker ps
```

### Consultar los registros

```bash
docker logs devops-itla-app
```

### Detener el contenedor

```bash
docker stop devops-itla-app
```

### Volver a iniciar el contenedor

```bash
docker start devops-itla-app
```

### Reiniciar el contenedor

```bash
docker restart devops-itla-app
```

## 5. Supervisión y monitoreo

La aplicación dispone de dos endpoints para comprobar su funcionamiento.

### Comprobar el estado del servicio

Dirección:

`http://localhost:3000/health`

Respuesta esperada:

```json
{
  "estado": "ok"
}
```

### Consultar las métricas

Dirección:

`http://localhost:3000/metrics`

Las métricas disponibles son:

- `solicitudes`: cantidad de solicitudes recibidas.
- `errores`: cantidad de respuestas con errores HTTP 500 o superiores.
- `tareas`: cantidad de tareas almacenadas en MongoDB.
- `segundosActivo`: tiempo de funcionamiento del servidor.

### Revisar los registros

Para consultar los registros del contenedor:

```bash
docker logs devops-itla-app
```

Los registros se generan en formato JSON e incluyen el método HTTP, la ruta solicitada, el código de respuesta y el tiempo de procesamiento.

## 6. Pruebas de funcionamiento

Para comprobar que la aplicación funciona correctamente se deben ejecutar las pruebas automatizadas:

```bash
npm test
```

El resultado esperado es que las nueve pruebas implementadas finalicen correctamente.

También se puede ejecutar el análisis estático:

```bash
npm run lint
```

## 7. Integración y entrega continua

El pipeline está configurado mediante GitHub Actions en:

`.github/workflows/ci.yml`

Se ejecuta automáticamente al realizar cambios en la rama `main` o al crear un Pull Request dirigido a esa rama.

Las etapas son:

1. Obtener el código del repositorio.
2. Configurar Node.js.
3. Instalar las dependencias.
4. Ejecutar el análisis estático.
5. Ejecutar las pruebas automatizadas con cobertura.
6. Construir la imagen Docker.
7. Publicar el frontend mediante GitHub Pages.

Para revisar el resultado se debe ingresar al repositorio de GitHub y abrir la pestaña **Actions**.

Un resultado verde indica que los trabajos del pipeline finalizaron correctamente.

## 8. Procedimientos para solucionar problemas

### La aplicación no inicia

- Comprobar que Node.js esté instalado.
- Verificar que las dependencias estén instaladas.
- Revisar que el archivo `.env` exista.
- Consultar los mensajes de error de la terminal.

### No se conecta a MongoDB Atlas

- Revisar que `MONGODB_URI` esté configurada correctamente.
- Verificar el usuario y la contraseña de la conexión.
- Comprobar la configuración de acceso de red de MongoDB Atlas.
- Revisar los registros de la aplicación.

### El puerto 3000 está ocupado

Comprobar qué proceso utiliza el puerto:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen
```

Si el contenedor Docker está ocupando el puerto, detenerlo:

```bash
docker stop devops-itla-app
```

### El contenedor no funciona

Consultar su estado:

```bash
docker ps -a
```

Consultar los registros:

```bash
docker logs devops-itla-app
```

### El pipeline de GitHub Actions falla

- Abrir la pestaña Actions del repositorio.
- Seleccionar la ejecución fallida.
- Identificar el trabajo que presenta el error.
- Revisar los registros del paso fallido.
- Corregir el problema y volver a enviar los cambios.

## 9. Seguridad y mantenimiento

- No publicar el archivo `.env`.
- No compartir las credenciales de MongoDB Atlas.
- Mantener las dependencias actualizadas.
- Utilizar una base de datos independiente para las pruebas.
- Revisar periódicamente los registros y las métricas.
- Mantener protegidas las credenciales almacenadas en GitHub Secrets.
- Revisar las reglas de acceso de red de MongoDB Atlas y evitar permisos públicos innecesarios.

## 10. Alertas y respuesta operativa

El proyecto proporciona métricas básicas, pero no cuenta actualmente con un sistema externo de alertas automáticas.

Se establecen los siguientes criterios de revisión manual:

| Situación | Acción recomendada |
|---|---|
| El endpoint `/health` no responde | Revisar el estado del servidor o contenedor |
| La métrica `errores` es mayor que cero | Consultar los registros para identificar la causa |
| La conexión a MongoDB falla | Revisar credenciales y acceso de red |
| El contenedor aparece como no saludable | Consultar los registros y comprobar `/health` |
| El pipeline aparece en rojo | Revisar el paso fallido y corregir el problema |

## 11. Conclusión

Este manual proporciona los procedimientos básicos para operar y supervisar la aplicación. Su finalidad es facilitar el mantenimiento, la identificación de problemas y la continuidad del servicio utilizando las herramientas implementadas en el proyecto.