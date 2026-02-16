# Bitácora de Desarrollo - PWA Gestión de Revisión

## Fecha: 16 de Febrero, 2026

### 1. Solicitud Inicial (Prompt)

**Usuario:**

> Implementa el componente vistaEstadoArticulo para mi PWA de gestión del proceso de revisión por pares en una revista académica de ingeniería.
>
> MVP ya definido:
>
> - Panel de estado del artículo.
> - Asignación y seguimiento de revisores.
> - Comentarios estructurados con soporte offline.
>
> Escenario específico:
> Como editor, quiero visualizar en un solo lugar el estado de cada artículo (Enviado, Asignado, En revisión, Comentarios disponibles) para dar seguimiento sin revisar múltiples correos.
>
> Requerimientos:
>
> - UI: Lista de artículos con su estado.
> - Lógica: Gestión básica de artículos y renderizado dinámico.
> - Persistencia: LocalStorage.
> - Tecnologías: HTML5, CSS3, JS ES6 (Sin frameworks).

### 2. Componentes Entregados

#### [index.html](file:///c:/Users/franc/Desktop/Ingenieria%20de%20software/M1.4_PWArevisionX2/index.html)

- Estructura semántica para el panel del editor.
- Contenedor dinámico para la lista de artículos.
- Sistema de modales para interacciones futuras.

#### [style.css](file:///c:/Users/franc/Desktop/Ingenieria%20de%20software/M1.4_PWArevisionX2/style.css)

- Diseño funcional y limpio (simplificado a petición del usuario).
- Sistema de colores por estado:
  - **Azul**: Enviado.
  - **Amarillo**: Asignado.
  - **Naranja**: En revisión.
  - **Verde**: Comentarios disponibles.

#### [app.js](file:///c:/Users/franc/Desktop/Ingenieria%20de%20software/M1.4_PWArevisionX2/app.js)

- Clase `ArticleManager` para el manejo de estados.
- Persistencia robusta en `LocalStorage`.
- Lógica de "Deep Clone" para reiniciar datos de prueba sin mutaciones.

### 3. Notas de Ajustes

- Se corrigió un error de especificidad en CSS que impedía cerrar la ventana modal.
- Se optimizó la carga de datos iniciales para evitar que los cambios persistieran accidentalmente en la constante de respaldo.
