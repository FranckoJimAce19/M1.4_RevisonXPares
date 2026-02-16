# Gestión de Revisión PWA - Revista de Ingeniería

Este proyecto es una Aplicación Web Progresiva (PWA) diseñada para que los editores de revistas académicas gestionen el estado de los artículos en el proceso de revisión por pares.

## Estructura del Proyecto

- `assets/`: Recursos estáticos (iconos, imágenes).
- `css/`: Estilos de la aplicación.
- `js/`: Lógica central y gestión de datos.
- `index.html`: Punto de entrada principal.
- `manifest.json`: Configuración de la PWA para instalación.
- `sw.js`: Service Worker para soporte offline.

## Instrucciones para Ejecución

Para una experiencia completa (incluyendo la funcionalidad de PWA y Service Worker), se recomienda servir el proyecto a través de un servidor local:

### Opción A: Usando VS Code (Recomendado)

1. Abre la carpeta del proyecto en VS Code.
2. Si tienes la extensión **Live Server** instalada, haz clic en el botón "Go Live" en la barra inferior.
3. El navegador se abrirá automáticamente en `http://127.0.0.1:5500`.

### Opción B: Usando Python

Si tienes Python instalado, ejecuta el siguiente comando en la terminal dentro de la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`.

### Opción C: Apertura Directa

Puedes abrir el archivo `index.html` directamente en tu navegador.
_Nota: Algunas funciones de PWA (como el registro del Service Worker) podrían no funcionar correctamente en el protocolo `file://` en ciertos navegadores._

## Características del MVP

- **Panel de Estado**: Visualización clara de artículos (Enviado, Asignado, En revisión, Comentarios disponibles).
- **Persistencia**: Los cambios se guardan automáticamente en el `LocalStorage` del navegador.
- **Soporte Offline**: Capacidad básica de carga sin conexión mediante Service Worker.
- **Reseteo de Datos**: Función para restaurar los ejemplos iniciales para pruebas.

## Notas Técnicas

- Desarrollado con tecnologías estándar: HTML5, CSS3 y JavaScript ES6.
- Sin dependencias ni frameworks externos para máxima ligereza y cumplimiento de los requisitos.
