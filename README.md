# FUT Manager

FUT Manager es una solución Full-Stack diseñada para la gestión integral de clubes de fútbol y sus plantillas, inspirada en la estética y funcionalidad de FIFA Ultimate Team. La aplicación permite a los usuarios administrar jugadores, equipos y sus correspondientes cartas de estadísticas en un entorno moderno y reactivo.

El objetivo principal es proporcionar una herramienta educativa y funcional para demostrar la integración de tecnologías modernas en el desarrollo de software empresarial, incluyendo contenedores, APIs REST y interfaces de usuario premium.

## Tecnologías

El proyecto utiliza un stack tecnológico robusto y profesional:

- **React**: Biblioteca de JavaScript para construir interfaces de usuario reactivas, utilizando Hooks y React Router para la navegación.
- **Spring Boot**: Framework de Java líder para el backend, encargado de la lógica de negocio, seguridad y exposición de la API REST.
- **MySQL**: Motor de base de datos relacional para la persistencia segura de la información.
- **Docker Compose**: Herramienta para la orquestación de contenedores, permitiendo levantar todo el entorno (DB, Backend, Frontend) con un solo comando.
- **JUnit & Mockito**: Suite de pruebas para garantizar la calidad del código mediante tests unitarios y simulación de dependencias.
- **DTOs (Data Transfer Objects)**: Implementados para desacoplar el modelo de datos interno de la API externa, mejorando la seguridad y flexibilidad.
- **MapStruct**: Generador de código para el mapeo automático y eficiente entre Entidades y DTOs.

## Arquitectura del Proyecto

La aplicación sigue un diseño modular y estructurado:

- **Frontend**: Single Page Application (SPA) desarrollada con React y Vite.
- **Backend**: Microservicio basado en Spring Boot.
- **Base de Datos**: Instancia de MySQL 8.0 gestionada mediante volúmenes para persistencia.
- **Docker**: Entorno aislado que garantiza la paridad entre desarrollo y producción.

### Arquitectura de Capas (Backend)

1. **Controller**: Capa de entrada que gestiona las peticiones HTTP y devuelve respuestas JSON.
2. **Service**: Contiene la lógica de negocio y procesamiento de datos.
3. **Repository**: Interfaz de Spring Data JPA para la comunicación directa con la base de datos.
4. **DTO**: Objetos ligeros para la transferencia de datos.
5. **Mapper**: Lógica de conversión mediante MapStruct.
6. **Entity**: Clases Java que representan las tablas de la base de datos (JPA).

## Funcionalidades

### Gestión de Jugadores
- **Crear**: Registro de nuevos jugadores con estadísticas detalladas (Ritmo, Tiro, Pase, etc.).
- **Editar**: Actualización dinámica de valoraciones y datos personales.
- **Eliminar**: "Quicksell" de jugadores para limpiar el club.
- **Listar**: Visualización completa de la plantilla con búsqueda global.

### Gestión de Equipos
- **Creación de Clubes**: Registro de equipos reales o personalizados por liga.
- **Edición**: Modificación de nombres y ligas asociadas.
- **Relaciones**: Vinculación automática entre jugadores y sus clubes.

### Gestión de Cartas FUT
- **Visualización**: Renderizado dinámico de cartas estilo FIFA (Bronce, Plata, Oro, Oro Especial) basado en el rating del jugador.
- **Estadísticas**: Visualización de 6 atributos clave (PAC, SHO, PAS, DRI, DEF, PHY).

### Plantilla FUT
- **Campo Visual**: Representación táctica en un campo de fútbol (4-3-3).
- **Alineación**: Posicionamiento automático de jugadores según su rol (POR, DFC, MC, DC).

### Dashboard
- **Estadísticas Generales**: Contadores de jugadores y medias del club.
- **Rankings**: Gráficas de Recharts mostrando los mejores jugadores por valoración y los equipos con mayor media.
- **Estado del Sistema**: Monitorización en tiempo real de la infraestructura.

### Tests
- **Cobertura Unitario**: Pruebas sobre servicios de Player y Team.
- **Dashboard de Calidad**: Visualización integrada en la UI que muestra el estado (PASS/FAIL) y duración de los tests reales.

## Base de Datos

El diseño relacional se compone de las siguientes entidades principales:

- **Player (Jugador)**: Atributos de estadísticas, posición, rating y claves foráneas.
- **Team (Equipo)**: Nombre del club y liga.
- **FutCard**: Aunque visualmente integrada en Player, representa la entidad de estadísticas FUT.

**Relación**: `Team` 1:N `Player` (Un equipo tiene múltiples jugadores).

## Cómo levantar el proyecto

### Requisitos previos
- **Docker** instalado.
- **Docker Compose** instalado.

### Ejecutar la aplicación

Desde la raíz del proyecto, ejecute:

```bash
docker compose up --build
```

Esto levantará los siguientes contenedores:
- **frontend**: React UI en el puerto 43871.
- **backend**: API Spring Boot en el puerto 48732.
- **mysql**: Base de datos MySQL en el puerto 55321.
- **phpmyadmin**: Gestor web de DB en el puerto 49073.

## Acceso a la Aplicación

- **Frontend**: [http://localhost:43871](http://localhost:43871)
- **Backend API**: [http://localhost:48732](http://localhost:48732)
- **phpMyAdmin**: [http://localhost:49073](http://localhost:49073)
- **MySQL**: `localhost:55321`

### Credenciales de Base de Datos
- **Base de datos**: `futmanagerdb`
- **Usuario**: `futadmin`
- **Contraseña**: `FutPass_2026_XYZ`

## Endpoints principales de la API

| Entidad | GET | POST | PUT | DELETE |
| :--- | :--- | :--- | :--- | :--- |
| **Jugadores** | `/api/players` | `/api/players` | `/api/players/{id}` | `/api/players/{id}` |
| **Equipos** | `/api/teams` | `/api/teams` | `/api/teams/{id}` | `/api/teams/{id}` |
| **Tests** | `/api/diagnostic/tests` | - | - | - |


## Autor
**nachoruiz07** - [GitHub](https://github.com/nachoruiz07)

## Conclusiones

Este proyecto ha permitido profundizar en el ecosistema **Spring Boot** y **React**, dominando la comunicación asíncrona mediante APIs REST y la gestión de estados. El uso de **Docker** ha sido clave para garantizar un entorno de desarrollo reproducible, mientras que la implementación de **DTOs** y **MapStruct** ha asegurado una arquitectura limpia y profesional, lista para escalabilidad y mantenimiento académico.
