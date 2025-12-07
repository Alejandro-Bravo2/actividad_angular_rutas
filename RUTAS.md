# Rutas Disponibles

## Rutas principales
- `/` → Redirige a `/inicio`
- `/inicio` → Página de inicio con navegación y demostración de queryParams
- `/acerca` → Página acerca de la aplicación
- `/usuarios` → Lista de usuarios (Usuario 1, Usuario 2)
- `/usuarios/1` → Detalle del Usuario 1
- `/usuarios/2` → Detalle del Usuario 2
- `/admin` → Panel de administración (protegido por guard)
- Cualquier otra ruta → Página 404

## Funcionalidades por actividad

### Actividad 1: Rutas Básicas
- Navega a /inicio y /acerca usando los enlaces del menú

### Actividad 2: Parámetros de Ruta
- Ve a /usuarios y haz clic en Usuario 1 o Usuario 2
- Observa cómo cambia el ID en la URL y en el contenido

### Actividad 3: Lazy Loading
- Abre DevTools (F12) > Network
- Intenta acceder a /admin
- Observa los archivos chunk-*.js que se cargan

### Actividad 4: Guards
- Intenta acceder a /admin (te redirigirá a /inicio porque no estás autenticado)
- El servicio Auth tiene loggedIn = false por defecto

### Actividad 5: Redirecciones y Query Params
- Accede a una ruta que no existe (ej: /asdasd) para ver el 404
- En /inicio, haz clic en "Navegar con Query Params"
- Observa cómo aparece ?promo=blackFriday en la URL y se muestra el mensaje

## Para iniciar el proyecto
```bash
ng serve
```
