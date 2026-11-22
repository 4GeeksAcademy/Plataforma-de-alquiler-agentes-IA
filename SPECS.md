# AgentHub: especificación funcional y técnica

## 1. Producto y alcance

AgentHub es un prototipo de panel de administración para una plataforma SaaS de alquiler de agentes de inteligencia artificial. La persona administradora consulta los ingresos del mes, gestiona usuarios, agentes y habilidades, revisa contrataciones e inspecciona errores.

Todas las operaciones son simuladas. El prototipo no incluye autenticación, pagos, alquileres reales ni ejecución de prompts o agentes.

## 2. Stack y restricciones

- HTML semántico para la navegación, el contenido principal, las tablas y los diálogos.
- Tailwind CSS exclusivamente mediante CDN. El modo oscuro utiliza las variantes `dark:` de Tailwind.
- JavaScript vanilla para la navegación y las interacciones.
- Sin React, Vue, jQuery, herramientas de compilación, backend ni APIs.
- Sin archivos CSS personalizados, bloques `<style>` ni atributos `style`.
- Datos de ejemplo hardcodeados en el código y coherentes entre secciones. Las operaciones modifican únicamente el estado en memoria; al recargar se restaura la muestra inicial.
- Diseño responsive para escritorio y tablet.

## 3. Comportamiento común

- La barra lateral permanece visible en escritorio y tablet y contiene enlaces a las seis secciones. La sección activa se distingue visualmente y mediante `aria-current`.
- Cambiar de sección no recarga la página ni cambia el tema seleccionado. El selector de modo claro y oscuro está ubicado en la barra superior y utiliza las variantes `dark:` de Tailwind.
- Las tablas que necesiten más espacio se desplazan dentro de su contenedor, sin provocar desplazamiento horizontal de toda la página.
- Cada dropdown contiene únicamente las acciones indicadas para su sección. Se cierra al seleccionar una acción o al hacer clic fuera.
- Todos los modales se cierran mediante un botón o al hacer clic en el backdrop. Un clic dentro del contenido no los cierra; cerrar un modal de edición sin guardar descarta los cambios.

## 4. Requisitos por sección

### 4.1. Dashboard

1. Mostrar exactamente cuatro métricas: **Ingresos totales del mes**, **Pérdidas por descuentos y cupones**, **Cantidad de agentes activos** y **Cantidad de agentes fallando**.
2. Las cuatro tarjetas se disponen en una cuadrícula de 2×2 en escritorio. Cada tarjeta incluye icono, etiqueta y valor, con colores de acento diferenciados entre sí y sombras sutiles. Los importes se expresan en euros y se identifica el mes de referencia.
3. Bajo las tarjetas se reserva un área de ancho completo para el gráfico semanal, delimitada con un borde discontinuo y una etiqueta visible. El espacio representa siete días identificables. No se exige un gráfico interactivo.
4. En tablet las tarjetas se redistribuyen de forma adaptable, sin provocar desbordamiento horizontal.
5. Con la muestra inicial, las métricas muestran **470 €**, **30 €**, **2 agentes activos** y **2 agentes fallando**, respectivamente.

### 4.2. Gestión de usuarios

1. Mostrar al menos cinco usuarios en una tabla con nombre, email, plan y estado. El estado incluye un badge visual con texto.
2. Cada fila tiene su propio dropdown con exactamente las acciones **Ver detalle** y **Eliminar**.
3. **Ver detalle** abre un modal con el registro completo: ID, nombre, email, plan, fecha de alta y estado. El modal se cierra con su botón o con un clic en el backdrop.
4. **Eliminar** retira al usuario de la lista actual, sin alterar los contratos históricos.

### 4.3. Gestión de agentes

1. Mostrar al menos cuatro agentes con nombre, propietario y estado. El badge de estado admite los valores **Activo**, **Inactivo** y **Fallando**.
2. Las skills de cada agente están inicialmente colapsadas y se expanden o colapsan con una transición.
3. Cada agente tiene su propio dropdown con exactamente las acciones **Configurar** y **Eliminar**.
4. **Configurar** abre un modal con el prompt de sistema actual en un `textarea` editable. **Guardar** aplica el cambio en memoria; cerrar o cancelar lo descarta. El prompt no se ejecuta.
5. **Eliminar** retira al agente del listado y actualiza los recuentos vigentes, sin modificar los contratos ni los errores históricos.

### 4.4. Skills

1. El panel incluye una breve explicación contextual de qué es una skill: una capacidad individual —como análisis de datos, redacción o atención al cliente— que puede asignarse a uno o varios agentes para especializarlos.
2. Mostrar al menos cuatro habilidades con nombre y descripción.
3. Mostrar el número de agentes vigentes que utiliza cada habilidad, calculado a partir de sus asignaciones.
4. Cada habilidad tiene su propio dropdown con exactamente las acciones **Ver detalle** y **Eliminar**. El detalle muestra el registro de la habilidad.
5. **Eliminar** retira la habilidad del catálogo y de las asignaciones vigentes, sin modificar los contratos históricos.

### 4.5. Contrataciones

1. Mostrar al menos cuatro contratos con cliente, agente y skills contratadas. Se muestran tanto contratos activos como pasados; la fecha fija de referencia de la demo es el **24 de noviembre de 2026**.
2. Cada contrato muestra sus fechas de inicio y fin y el importe total final en euros.
3. Cada fila tiene su propio dropdown con la acción **Ver detalle**.
4. **Ver detalle** abre un modal con el precio individual de cada skill, el subtotal, los descuentos o cupones aplicados y el importe final.

### 4.6. Log de errores

1. Mostrar al menos seis registros con timestamp, agente, tipo de error y descripción.
2. Cada registro muestra su estado y un badge visual con texto que identifica la gravedad. Los colores del badge son: **alta** en rojo, **media** en ámbar y **baja** en azul, siempre acompañados de la etiqueta textual correspondiente.
3. Cada fila tiene su propio dropdown con exactamente las acciones **Ver detalle** y **Marcar como resuelto**.
4. **Ver detalle** abre un modal que muestra la traza ficticia completa. **Marcar como resuelto** actualiza el estado visible, conserva el registro y no cambia por sí solo el estado del agente.

## 5. Datos de ejemplo

Los identificadores son estables y se utilizan para relacionar los registros. La moneda es EUR y el mes fijo de la demo es noviembre de 2026.

### 5.1. Usuarios

| ID | Nombre | Email | Plan | Fecha de alta | Estado |
|---|---|---|---|---|---|
| U1 | Ana Torres | ana@example.com | Profesional | 2026-01-15 | Activo |
| U2 | Bruno Pérez | bruno@example.com | Básico | 2026-03-10 | Activo |
| U3 | Carla Ruiz | carla@example.com | Profesional | 2026-04-22 | Activo |
| U4 | Diego Martín | diego@example.com | Básico | 2026-06-08 | Inactivo |
| U5 | Elena Vidal | elena@example.com | Profesional | 2026-09-17 | Activo |

### 5.2. Skills

| ID | Nombre | Descripción | Precio por contrato |
|---|---|---|---:|
| S1 | Análisis de datos | Analiza datos y resume los resultados. | 100 € |
| S2 | Redacción | Redacta contenido a partir de instrucciones. | 60 € |
| S3 | Atención al cliente | Responde consultas de clientes. | 80 € |
| S4 | Clasificación | Clasifica solicitudes según su contenido. | 40 € |

### 5.3. Agentes

| ID | Nombre | Propietario | Estado | Skills | Prompt de sistema |
|---|---|---|---|---|---|
| A1 | Analista | U1, Ana Torres | Activo | S1, S2 | Analiza los datos proporcionados y redacta un resumen claro. |
| A2 | Asistente de soporte | U2, Bruno Pérez | Fallando | S3, S4 | Atiende consultas y clasifica las solicitudes recibidas. |
| A3 | Consultor | U3, Carla Ruiz | Activo | S1, S3 | Analiza la información y responde las consultas del cliente. |
| A4 | Clasificador | U4, Diego Martín | Fallando | S4 | Clasifica cada solicitud según su contenido. |

Los recuentos iniciales derivados de estas asignaciones son: S1, **2 agentes**; S2, **1 agente**; S3, **2 agentes**; y S4, **2 agentes**.

### 5.4. Contratos

Cada contrato conserva el nombre del cliente y del agente, las skills y sus precios en el momento de la contratación. La cantidad de cada skill es una por contrato.

| ID | Cliente | Agente | Skills y precios individuales | Inicio | Fin | Subtotal | Rebaja | Total |
|---|---|---|---|---|---|---:|---|---:|
| C1 | U2, Bruno Pérez | A1, Analista | S1: 100 €; S2: 60 € | 2026-11-03 | 2026-11-30 | 160 € | Descuento: 10 € | 150 € |
| C2 | U3, Carla Ruiz | A2, Asistente de soporte | S3: 80 €; S4: 40 € | 2026-11-05 | 2026-11-30 | 120 € | Cupón: 20 € | 100 € |
| C3 | U4, Diego Martín | A3, Consultor | S1: 100 €; S3: 80 € | 2026-11-10 | 2026-11-30 | 180 € | Ninguna: 0 € | 180 € |
| C4 | U5, Elena Vidal | A4, Clasificador | S4: 40 € | 2026-11-12 | 2026-11-18 | 40 € | Ninguna: 0 € | 40 € |

### 5.5. Errores

Los timestamps están expresados en UTC. Las trazas son datos ficticios completos para esta demostración.

| ID | Timestamp UTC | Agente | Tipo | Descripción | Gravedad | Estado | Traza completa |
|---|---|---|---|---|---|---|---|
| E1 | 2026-11-18 09:15:00 | A2, Asistente de soporte | Tiempo de espera | La solicitud de soporte agotó el tiempo disponible. | Alta | Abierto | `Solicitud de soporte -> procesamiento -> TimeoutError: tiempo agotado` |
| E2 | 2026-11-18 10:30:00 | A4, Clasificador | Entrada inválida | La solicitud no contiene texto para clasificar. | Media | Abierto | `Solicitud de clasificación -> validación -> ValueError: texto vacío` |
| E3 | 2026-11-19 08:05:00 | A1, Analista | Datos incompletos | Faltan datos para generar el resumen. | Media | Resuelto | `Solicitud de análisis -> validación -> ValueError: datos incompletos` |
| E4 | 2026-11-19 11:42:00 | A2, Asistente de soporte | Procesamiento | No se pudo clasificar la consulta. | Alta | Abierto | `Solicitud de soporte -> clasificación -> ProcessingError: clasificación fallida` |
| E5 | 2026-11-20 14:10:00 | A3, Consultor | Formato inválido | El contenido recibido tiene un formato no válido. | Baja | Resuelto | `Solicitud de consulta -> lectura -> FormatError: formato no válido` |
| E6 | 2026-11-21 16:25:00 | A4, Clasificador | Procesamiento | No se pudo completar la clasificación. | Alta | Abierto | `Solicitud de clasificación -> procesamiento -> ProcessingError: clasificación fallida` |

### 5.6. Cálculos e integridad

- El dashboard contabiliza los contratos que empiezan en el mes de referencia. Los ingresos son la suma de sus importes finales: 150 + 100 + 180 + 40 = **470 €**. Las pérdidas son la suma de descuentos y cupones: 10 + 20 = **30 €**.
- Los agentes se cuentan por su estado vigente: inicialmente hay **2 activos** y **2 fallando**. Resolver un error no modifica esos estados.
- Eliminar un registro lo oculta de su lista vigente, pero no elimina en cascada contratos ni errores. El histórico conserva los nombres, skills e importes registrados.
- Si se elimina al propietario de un agente, el agente conserva su nombre como referencia, sin enlace a un registro vigente.

## 6. Inventario de componentes reutilizables

- Estructura del panel con barra lateral y encabezado de vista.
- Selector de modo claro y oscuro.
- Tarjeta de métrica y contenedor del gráfico semanal.
- Tabla o lista responsive y fila de datos.
- Badge de estado o gravedad.
- Dropdown de acciones por fila.
- Modal compartido para detalle y configuración.
- Campo de texto multilínea para el prompt.
- Control de expansión de skills con transición.

## 7. Criterios de aceptación

1. Al inspeccionar el código y la red, Tailwind se carga mediante CDN y no hay frameworks de aplicación, CSS propio, estilos inline, compilación, backend ni llamadas a APIs.
2. A 768 px y 1440 px, la barra lateral permanece visible al recorrer las seis secciones, solo la vista actual figura como activa y no hay desbordamiento horizontal de página. El tema cambia en toda la interfaz y se mantiene al navegar.
3. Al cargar la muestra, el dashboard muestra únicamente las cuatro métricas requeridas dispuestas en cuadrícula 2×2, con iconos, colores de acento diferenciados y sombras sutiles: **470 €**, **30 €**, **2 activos** y **2 fallando**. Bajo las tarjetas, el área semanal ocupa todo el ancho, está delimitada con borde discontinuo, muestra una etiqueta visible y siete días identificables. En tablet, las tarjetas se redistribuyen sin desbordamiento horizontal.
4. La tabla muestra al menos cinco usuarios con nombre, email, plan y badge de estado. Cada dropdown ofrece exactamente **Ver detalle** y **Eliminar**. El modal muestra el registro completo; eliminar un usuario lo retira de la lista y sus contratos siguen siendo consultables.
5. Se muestran al menos cuatro agentes con nombre, propietario y estado. Sus skills empiezan colapsadas y se despliegan con transición. Cada dropdown ofrece **Configurar** y **Eliminar**; al guardar un prompt y reabrir el modal aparece el cambio, mientras que cancelarlo lo descarta. Eliminar un agente actualiza los recuentos vigentes.
6. El panel de Skills muestra una explicación contextual de qué es una skill. Se muestran al menos cuatro habilidades con nombre, descripción y recuentos iniciales **2, 1, 2 y 2**. Cada dropdown ofrece **Ver detalle** y **Eliminar**. Eliminar una skill la retira de las asignaciones vigentes, pero no del desglose histórico de contratos.
7. Se muestran al menos cuatro contratos con cliente, agente, skills, fechas e importe. El cuarto contrato finaliza antes de la fecha de referencia (24/11/2026) y aparece como pasado. Cada fila tiene un dropdown con **Ver detalle**. En cada modal, la suma de precios individuales menos la rebaja coincide con el importe de la tabla.
8. Se muestran al menos seis errores con timestamp, agente, tipo, descripción, estado y badge de gravedad. Los badges de gravedad alta son rojos, los de media son ámbar y los de baja son azules, siempre acompañados de texto. Cada dropdown ofrece **Ver detalle** y **Marcar como resuelto**. El modal muestra la traza completa; resolver un error cambia su estado, pero no el del agente.
9. Un dropdown abierto se cierra al hacer clic fuera o seleccionar una acción. En cada tipo de modal, un clic dentro no lo cierra; tanto el botón de cierre como un clic en el backdrop lo cierran. Cerrar el modal de configuración sin guardar descarta la edición.
10. Tras eliminar un registro, editar un prompt o resolver un error, recargar restaura los registros, métricas y valores iniciales.