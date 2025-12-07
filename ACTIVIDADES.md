# Actividades Prácticas: Rutas en Angular

Este proyecto implementa todas las actividades del documento de rutas en Angular.

## Cómo ejecutar el proyecto

```bash
npm install
ng serve
```

Abre tu navegador en http://localhost:4200

## Actividades implementadas

### Actividad 1: Rutas Básicas y routerLink
- Componentes: `InicioComponent` y `AcercaComponent`
- Rutas configuradas: `/inicio` y `/acerca`
- Menú de navegación con `routerLink` en ambos componentes
- Redirección automática de `/` a `/inicio`

### Actividad 2: Parámetros de Ruta y rutas hija
- Componente `UsuarioComponent` lista usuarios
- Componente `UsuarioDetalleComponent` muestra detalles del usuario
- Ruta `/usuarios` con rutas hijas `/usuarios/:id`
- Uso de `ActivatedRoute` para obtener el parámetro `id`

### Actividad 3: Lazy Loading de Módulos
- Módulo `AdminModule` con carga perezosa
- Ruta `/admin` usa `loadChildren`
- Componente `AdminDashboardComponent`
- Verifica en DevTools (Network) la carga diferida del bundle

### Actividad 4: Route Guards (CanActivate)
- Servicio `AuthService` con métodos `isLoggedIn()`, `login()`, `logout()`
- Guard `authGuard` protege la ruta `/admin`
- Si no hay autenticación, redirige a `/inicio`
- Por defecto el usuario NO está autenticado

### Actividad 5: Navigation extras y Redirecciones
- Ruta wildcard `**` muestra `NotFoundComponent` (404)
- Redirección de `/` a `/inicio`
- Navegación programática con `queryParams` (botón en página de inicio)
- Lectura de query params con `ActivatedRoute.queryParams`

## Pruebas a realizar

1. Navegar entre Inicio y Acerca usando el menú
2. Ir a Usuarios y hacer clic en Usuario 1 o Usuario 2
3. Intentar acceder a /admin (debería redirigir a /inicio)
4. Navegar a una ruta inexistente para ver el 404
5. En Inicio, hacer clic en "Navegar con Query Params" para ver los parámetros de consulta

## Estructura de archivos

```
src/app/
├── acerca/              # Actividad 1
├── inicio/              # Actividad 1 y 5
├── usuario/             # Actividad 2
├── usuario-detalle/     # Actividad 2
├── admin/               # Actividad 3
│   ├── admin-module.ts
│   ├── admin-routing-module.ts
│   └── admin-dashboard/
├── auth/                # Actividad 4
│   ├── auth.ts
│   └── auth-guard.ts
├── not-found/           # Actividad 5
└── app.routes.ts        # Configuración principal de rutas
```
