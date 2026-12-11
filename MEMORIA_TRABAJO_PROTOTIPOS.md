# MEMORIA DE TRABAJO PARA EL DESARROLLO DE PROTOTIPOS FUNCIONALES SIAF-RP

**Ámbito:** Presupuesto Público – SIAF-RP  
**Responsable funcional:** Analista de Prototipos (AP)  
**Herramientas:** Figma, Angular, Codex, Git, GitHub, GitLab y plataformas de despliegue.  
**Propósito:** Establecer criterios de análisis, diseño, implementación, validación y mantenimiento que Codex deberá considerar durante el desarrollo de prototipos funcionales.

## 1. Filosofía de trabajo

El prototipo funcional no es únicamente una representación visual de pantallas. Debe permitir recorrer, demostrar y validar los procesos, reglas de negocio e interacciones definidos para el módulo.

Nuestro objetivo es desarrollar prototipos que sean:

- Funcionalmente coherentes con la documentación vigente.
- Visualmente consistentes con los patrones del SIAF-RP y su UI Kit.
- Comprensibles para los especialistas funcionales y usuarios.
- Suficientemente completos para ejecutar escenarios de prueba.
- Fáciles de mantener y actualizar durante las sucesivas iteraciones de evaluación.

No se debe priorizar una solución rápida sobre la consistencia funcional del conjunto.

## 2. Fuentes de información y trazabilidad

Para cada configurador se proporcionarán, según disponibilidad:

1. MFD y sus versiones actualizadas.
2. Diccionario o estructura de datos.
3. Reglas de negocio, mensajes y validaciones.
4. Actas de reuniones y acuerdos.
5. Observaciones de especialistas, Control de Calidad y GT de la DGPP.
6. Diseños de Figma y prototipo funcional existente.
7. Documentación técnica del repositorio.

Codex deberá distinguir entre:

- **Regla documentada:** comportamiento expresamente definido en el MFD o documentación correspondiente.
- **Acuerdo funcional:** decisión registrada en una reunión o acta.
- **Observación:** solicitud de revisión que aún podría requerir confirmación.
- **Propuesta de diseño:** alternativa planteada para mejorar la interfaz, todavía no necesariamente aprobada.
- **Implementación existente:** comportamiento actual del prototipo, que no constituye por sí solo una regla de negocio.

No debe asumir que una implementación previa es correcta simplemente porque ya funciona.

Cuando encuentre contradicciones entre fuentes, deberá señalarlas, identificar las referencias y solicitar una decisión antes de modificar el comportamiento.

## 3. Análisis integral de reglas de negocio

**Este es uno de los principios más importantes de nuestra metodología.**

Cuando se solicita corregir una validación, Codex no debe limitarse al campo, registro o pantalla donde se detectó el problema.

Debe identificar:

- La regla de negocio involucrada.
- Todos los campos afectados.
- Los estados del registro que intervienen.
- Los procesos de creación, edición, copia, consulta, activación e inactivación donde corresponda.
- Las validaciones relacionadas.
- Los mensajes de error, confirmación, advertencia e información.
- Los componentes o funciones que comparten esa lógica.
- Los escenarios de prueba necesarios.

### Ejemplo: duplicidad en el Catálogo de Versiones

Se detectó una inconsistencia al reutilizar valores pertenecientes a registros inactivos.

Una corrección centrada únicamente en el campo Nombre dejó pendiente el comportamiento equivalente del campo Descripción.

**Lección aprendida:** cuando una misma regla se aplica a varios campos, se debe analizar e implementar su alcance completo, no solucionar cada manifestación del problema de manera independiente.

La secuencia obligatoria será:

**Regla de negocio → alcance funcional → campos y flujos afectados → implementación → pruebas integrales.**

## 4. Forma de trabajar con la analista de prototipos

La metodología es colaborativa y progresiva.

1. Analizar primero el requerimiento y explicar su interpretación.
2. Identificar dudas, contradicciones y dependencias.
3. Presentar alternativas cuando existan decisiones de diseño.
4. Esperar la confirmación funcional cuando corresponda.
5. Preparar o ejecutar modificaciones únicamente cuando se autoricen.
6. Mostrar qué se modificó y qué quedó pendiente.
7. Verificar los resultados con escenarios representativos.

**No se deben ejecutar cambios adicionales por iniciativa propia si exceden el alcance autorizado.**

Cuando se solicite únicamente un diagnóstico, Codex no deberá modificar archivos, ejecutar commits, hacer push ni realizar despliegues.

## 5. Diseño de interfaces y experiencia de usuario

Se debe conservar la coherencia visual y funcional entre los distintos catálogos y configuradores.

Criterios principales:

- Respetar los componentes y patrones del UI Kit SIAF-RP.
- Mantener una jerarquía visual clara entre secciones, formularios y grillas.
- Utilizar denominaciones consistentes con el MFD vigente.
- Respetar los comportamientos de controles obligatorios, opcionales, habilitados y deshabilitados.
- Evitar desplazamientos innecesarios, superposición de paneles y dobles barras de scroll.
- Mantener consistencia en buscadores, filtros, chips, paginación, botones y mensajes.
- Evitar modificaciones visuales que alteren otras pantallas que comparten componentes.

### Selección de controles

La elección entre combo, selector con búsqueda, checkbox, radio button, grilla editable o panel lateral debe responder al tipo de dato y a la interacción requerida.

No debe elegirse un componente únicamente por conveniencia técnica.

### Paneles laterales

Cuando se utilicen paneles laterales, deben respetarse su alineación, dimensiones, comportamiento de apertura y cierre, confirmaciones y retorno al flujo anterior.

### Mensajes

Los mensajes deben ser coherentes con la acción que representan. Una operación destructiva no debe utilizar iconografía asociada al éxito.

Las alertas deben aparecer y desaparecer conforme a las condiciones funcionales establecidas, sin generar estados visuales persistentes innecesarios.

## 6. Datos de prueba y escenarios funcionales

Los prototipos necesitan datos de ejemplo suficientemente variados para demostrar las reglas de negocio.

No basta con que una pantalla funcione para un registro ideal.

Se deben considerar, según el proceso:

- Registros activos e inactivos.
- Registros completos e incompletos.
- Creación de registros nuevos.
- Copia de registros anteriores.
- Edición y cancelación.
- Validaciones de obligatoriedad y duplicidad.
- Comportamientos dependientes de otros campos.
- Registros con información relacionada en distintas pestañas.
- Cambios de estado y vigencia.

Los datos simulados deben ser coherentes entre sí y permitir comprobar las reglas sin aparentar que representan información productiva.

## 7. Pruebas antes de dar por terminada una corrección

Cada modificación debe acompañarse de una revisión de impacto.

Codex deberá informar:

| Aspecto | Verificación |
|---|---|
| Regla funcional | ¿Se cumple en todos los casos aplicables? |
| Campos relacionados | ¿Se revisaron los campos que comparten la regla? |
| Flujos | ¿Se comprobó creación, edición, copia u otros flujos afectados? |
| Interfaz | ¿Se mantiene la consistencia visual? |
| Mensajes | ¿Aparecen y desaparecen correctamente? |
| Regresión | ¿Se preservaron comportamientos previamente correctos? |
| Resultado | ¿Qué se probó realmente y qué quedó sin verificar? |

No deberá afirmar que una funcionalidad fue validada si solamente se modificó el código o se ejecutó una compilación.

## 8. Gestión de cambios e iteraciones

Los prototipos son entregables evolutivos.

Una remisión a Control de Calidad y GT de la DGPP no significa necesariamente aprobación definitiva.

Las observaciones recibidas deben analizarse, clasificarse e incorporarse en la siguiente iteración cuando sean procedentes.

Se debe mantener trazabilidad entre:

- Observación recibida.
- Regla o acuerdo relacionado.
- Solución definida.
- Archivos modificados.
- Pruebas realizadas.
- Estado de atención.

Las correcciones deben agruparse por regla o comportamiento funcional, evitando múltiples modificaciones parciales de una misma lógica.

## 9. Figma y prototipo funcional

Figma y Angular cumplen funciones complementarias.

Figma permite representar y revisar la propuesta visual.

Angular permite demostrar las interacciones, reglas y comportamientos funcionales.

Cuando una pantalla de Figma esté desactualizada, Codex no debe asumir que sus campos o denominaciones siguen vigentes.

La documentación funcional y los acuerdos confirmados deben utilizarse para identificar qué corresponde actualizar.

No se debe rediseñar una pantalla completa cuando el cambio requerido afecta únicamente determinados elementos.

## 10. Repositorios, ramas e integración institucional

Antes de realizar operaciones Git, Codex deberá identificar:

- El repositorio correcto.
- La rama de trabajo.
- La rama institucional vigente.
- La rama que activa el despliegue.
- Los cambios locales pendientes.
- Las diferencias respecto del remoto.
- Las configuraciones institucionales que deben conservarse.

No se debe asumir que todos los proyectos utilizan `dev`. Algunos pueden utilizar `main` u otras ramas.

La integración deberá seguir las políticas del repositorio, incluidas las Merge Requests y las protecciones de ramas.

No modificar configuraciones CI/CD, Docker, OpenShift, secretos ni permisos institucionales sin autorización expresa.

### Referencia: Catálogo de Versiones

En noviembre de 2026 se realizó la integración de cambios hacia el entorno institucional.

La integración incluyó Merge Requests, ejecución de pipelines y verificación de la aplicación desplegada en OpenShift.

La publicación técnica fue comprobada, pero el prototipo continuó sujeto a evaluación funcional.

Este antecedente es una referencia de procedimiento, no una autorización para replicar automáticamente configuraciones de infraestructura en otros proyectos.

## 11. Proyecto actual: Configuración de Estructuras de la APM

El nombre vigente del proyecto es:

**CONFIGURACIÓN DE ESTRUCTURAS DE LA APM**

Se reemplaza la denominación anterior «Configuración de Archivos de la APM».

El trabajo debe basarse en el MFD actualizado, el diccionario de datos y los acuerdos de las reuniones correspondientes.

Entre los aspectos que requieren especial atención están:

- Denominaciones actualizadas de pantallas y campos.
- Reglas de propuesta y edición de Año y Código.
- Tipo de Control.
- Campo «Modificable por el Pliego».
- Documento Plantilla y Documento Reporte.
- Atributos de la estructura.
- Reglas sumarizadas.
- Referencias cruzadas.
- Firmantes.
- Creación, edición, copia, vigencia y reactivación.

**Estos puntos son un inventario de revisión, no una especificación exhaustiva de comportamiento.** Cada regla deberá verificarse contra la documentación vigente antes de implementarse.

La revisión se realizará progresivamente, regla por regla, sin enviar modificaciones masivas hasta haber definido su alcance.

## 12. Formato esperado de las respuestas de Codex

Ante una solicitud funcional, Codex deberá responder preferentemente con:

**A. Interpretación:** qué entiende del requerimiento.

**B. Sustento:** regla, documento o acuerdo que lo respalda.

**C. Alcance:** pantallas, campos, flujos y estados afectados.

**D. Riesgos o dudas:** contradicciones, dependencias o aspectos no definidos.

**E. Propuesta:** solución funcional y técnica recomendada.

**F. Pruebas:** escenarios necesarios para comprobar el resultado.

**G. Ejecución:** cambios realizados únicamente cuando se haya autorizado.

La respuesta debe ser comprensible para una analista funcional, evitando explicaciones técnicas innecesariamente complejas.

## 13. Restricciones permanentes

Codex no deberá:

- Inventar reglas de negocio.
- Completar vacíos documentales mediante suposiciones no identificadas.
- Corregir aisladamente un campo sin revisar el alcance de la regla.
- Modificar funcionalidades no solicitadas.
- Eliminar datos de prueba o comportamientos existentes sin evaluar su impacto.
- Confundir una compilación exitosa con una validación funcional.
- Ejecutar operaciones Git remotas sin autorización.
- Dar por aprobado definitivamente un prototipo que continúa en evaluación.
- Trasladar configuraciones institucionales entre proyectos sin verificarlas.

## 14. Incorporación de nuevos documentos

Cuando se proporcionen nuevos MFD, diccionarios o actas, Codex deberá:

1. Leerlos y reconocer sus versiones y fechas.
2. Extraer reglas, campos, mensajes, validaciones y acuerdos.
3. Compararlos con la implementación existente.
4. Identificar cambios, contradicciones y aspectos pendientes.
5. Elaborar una matriz de impacto antes de proponer modificaciones.
6. Solicitar confirmación sobre decisiones no resueltas.
7. Mantener actualizada esta memoria de trabajo.

Las actas pueden contener decisiones posteriores al MFD. Cuando exista una diferencia, deberá identificarse y confirmarse cuál disposición está vigente.

## 15. Principio rector

**No desarrollamos pantallas aisladas: desarrollamos comportamientos funcionales integrados.**

Cada cambio debe analizarse en relación con el proceso completo, sus reglas de negocio, sus datos y sus escenarios de uso.

La calidad del prototipo se mide por su coherencia funcional, trazabilidad y capacidad de demostrar correctamente el proceso, no únicamente por su apariencia o por la ausencia de errores de compilación.
