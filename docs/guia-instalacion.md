# Guía de Instalación — Proyecto Final DevOps

**Institución:** Instituto Tecnológico de las Américas (ITLA)  
**Período:** 2026-C-3  
**Proyecto:** Aplicación web de gestión de tareas  
**Repositorio:** https://github.com/AlanAlmonte/-proyecto-final-devops-itla

## 1. Introducción

Esta guía explica cómo descargar, configurar e instalar la aplicación web de gestión de tareas desarrollada con Node.js, Express, MongoDB Atlas y Docker.

El proyecto permite administrar tareas mediante una interfaz web y una API REST, con persistencia de datos en MongoDB Atlas.

## 2. Requisitos del sistema

Antes de comenzar, se deben instalar las siguientes herramientas:

| Herramienta | Requisito |
|---|---|
| Sistema operativo | Windows, Linux o macOS |
| Node.js | Versión 20 o superior |
| npm | Incluido con Node.js |
| Git | Versión reciente |
| Docker Desktop | Necesario para ejecutar con contenedores |
| MongoDB Atlas | Cuenta y base de datos configurada |

## 3. Descargar el proyecto

Abrir una terminal y ejecutar:

```bash
git clone https://github.com/AlanAlmonte/-proyecto-final-devops-itla.git
```

Entrar en la carpeta del proyecto:

```bash
cd -proyecto-final-devops-itla
```

## 4. Instalar las dependencias

Ejecutar:

```bash
npm install
```

Este comando instala las dependencias necesarias para ejecutar la aplicación, realizar las pruebas y utilizar las herramientas de desarrollo.

## 5. Configurar MongoDB Atlas

1. Ingresar a MongoDB Atlas.
2. Crear o seleccionar un clúster.
3. Crear un usuario de base de datos.
4. Configurar el acceso de red para permitir la conexión desde el equipo donde se ejecutará la aplicación.
5. Obtener la cadena de conexión del clúster.

Se deben utilizar dos bases de datos independientes:

- `devops_itla`: base de datos de la aplicación.
- `devops_itla_test`: base de datos utilizada para las pruebas.

## 6. Configurar las variables de entorno

Crear un archivo llamado `.env` en la raíz del proyecto.

Agregar las siguientes variables:

```env
PORT=3000
MONGODB_URI=mongodb+srv://USUARIO:CONTRASENA@CLUSTER/devops_itla
MONGODB_TEST_URI=mongodb+srv://USUARIO:CONTRASENA@CLUSTER/devops_itla_test
```

Reemplazar los valores de ejemplo por las cadenas de conexión correspondientes.

**Importante:** el archivo `.env` contiene información privada y no debe publicarse en GitHub. El proyecto ya cuenta con reglas en `.gitignore` para excluirlo.

## 7. Ejecutar la aplicación

Iniciar el servidor con:

```bash
npm start
```

Cuando la conexión con MongoDB Atlas sea exitosa, el servidor comenzará a escuchar en el puerto 3000.

Abrir en el navegador:

```text
http://localhost:3000
```

## 8. Verificar el funcionamiento

Comprobar el estado del servicio:

```text
http://localhost:3000/health
```

Consultar las métricas:

```text
http://localhost:3000/metrics
```

Consultar las tareas:

```text
http://localhost:3000/api/tareas
```

La respuesta del endpoint `/health` debe indicar que el servicio está funcionando correctamente.

## 9. Ejecutar las pruebas

Para comprobar el funcionamiento de la API:

```bash
npm test
```

Las pruebas utilizan la variable `MONGODB_TEST_URI` para conectarse a la base de datos independiente de pruebas.

Para ejecutar el análisis estático:

```bash
npm run lint
```

## 10. Instalación y ejecución mediante Docker

Comprobar que Docker Desktop esté iniciado.

Construir la imagen:

```bash
docker build -t devops-itla:1.0 .
```

Iniciar el contenedor:

```bash
docker run -d --name devops-itla-app -p 3000:3000 --env-file .env devops-itla:1.0
```

Comprobar el estado:

```bash
docker ps
```

Consultar los registros:

```bash
docker logs devops-itla-app
```

Para detener el contenedor:

```bash
docker stop devops-itla-app
```

## 11. Integración con GitHub Actions

El proyecto incorpora un pipeline CI/CD ubicado en:

`.github/workflows/ci.yml`

Para que las pruebas automatizadas funcionen en GitHub Actions, se debe configurar el secreto `MONGODB_TEST_URI` desde:

**Settings → Secrets and variables → Actions.**

El pipeline realiza el análisis estático, ejecuta las pruebas, construye la imagen Docker y publica el frontend mediante GitHub Pages.

## 12. Solución de problemas comunes

| Problema | Posible solución |
|---|---|
| Node.js no está reconocido | Instalar Node.js y reiniciar la terminal |
| Error al instalar dependencias | Verificar conexión a Internet y ejecutar `npm install` |
| Error de conexión a MongoDB | Revisar las credenciales y el acceso de red |
| Puerto 3000 ocupado | Detener el proceso o contenedor que utiliza el puerto |
| Docker no inicia | Comprobar que Docker Desktop esté funcionando |
| Pruebas fallidas | Revisar `MONGODB_TEST_URI` y los registros de Jest |
| Pipeline fallido | Consultar los pasos del workflow en GitHub Actions |

## 13. Resultado esperado

Al completar la instalación, el usuario podrá:

- Abrir la interfaz web de gestión de tareas.
- Crear, consultar, actualizar y eliminar tareas.
- Almacenar información en MongoDB Atlas.
- Consultar el estado y las métricas de la aplicación.
- Ejecutar pruebas automatizadas.
- Utilizar la aplicación mediante Docker.

## 14. Conclusión

Esta guía permite reproducir la instalación del proyecto desde cero y facilita que otros desarrolladores puedan ejecutar, probar y mantener la aplicación utilizando las herramientas implementadas.