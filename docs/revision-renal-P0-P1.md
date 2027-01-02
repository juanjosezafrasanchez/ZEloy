# MedUrg ZEloy — revisión renal P0/P1 (2/01/2027)

## Alcance y estado
Copia de trabajo independiente del commit remoto `f349bfa79a29de4347846496f950a87d7ffcd650`. No se ha modificado GitHub ni GitHub Pages. **No apta para uso asistencial; validación clínica independiente pendiente.** El estado editorial de los siete registros es `en_revision`; no se generan recomendaciones automáticas ni dosis individualizadas. La tabla de consulta sólo se muestra después de elegir una presentación exacta y está destinada a revisión documental. El sistema localiza, opcionalmente, una fila de la ficha; no emite una dosis.

Se conservan byte por byte `index.html`, `acortar.html`, `escalas.html` y `docs/modelo-datos-ajuste-renal.md`. El documento de diseño original sigue vigente como objetivo editorial para el futuro motor clínico. Las pequeñas diferencias de nomenclatura entre el JSON embebido en JS y dicho diseño se corresponden con la arquitectura de esta fase documental, no con la aprobación del motor clínico.

## Cambios
- Entrada estricta decimal, edad entera, sexo explícito, errores persistentes y cálculo de Cockcroft–Gault sin reutilizar valores previos. Redondeo exclusivamente de presentación.
- Selección obligatoria de producto, concentración, forma farmacéutica y vía. No ignorar dosis o vías escritas en la búsqueda; no sustituir marcas no documentadas.
- Separación de catálogo, lógica matemática/reglas y UI. Origen y fechas visibles por registro; metadatos de revisión y límites inclusivos/exclusivos estructurados.
- No se convierte CrCl absoluto a normalizado ni se sustituye por TFGe. Para los dos productos cuya ficha tiene métrica normalizada, se pide valor documentado por el facultativo. El selector de estado renal no convierte un CrCl inestable en pauta; los casos especiales se mantienen como información de la fuente, nunca una recomendación automática.
- Peso de cálculo diferente del peso real para población posológica. Requisito de función hepática conservada en la comparación de ceftriaxona.
- Se preservan huecos documentales (875/125 exactamente 30 mL/min; cefuroxima normalizada entre 29 y 30 mL/min sin cubrir por los límites escritos de la ficha); no se redondean para encajar. No se resuelven discrepancias por extrapolación.
- Sin dependencias externas en ejecución, sin persistencia de datos ni telemetría incorporada.

## Inventario documental
Se revisó el apartado 4.2 (y precauciones pertinentes 4.3/4.4) de cada ficha el 02/01/2027. Las fichas compartidas identifican expresamente las presentaciones de 250/500 mg y de 1/2 g en las secciones 1, 2 y 8.

| Registro CIMA | Producto / vía | Revisión del texto | Fuente |
|---|---|---|---|
| 62802 | Amoxicilina/ácido clavulánico Sandoz 500/125 mg comprimido oral | 02/2026 | [FT](https://cima.aemps.es/cima/dochtml/ft/62802/FichaTecnica_62802.html) |
| 66423 | Amoxicilina/ácido clavulánico Sandoz 875/125 mg comprimido oral | 02/2026 | [FT](https://cima.aemps.es/cima/dochtml/ft/66423/FichaTecnica_66423.html) |
| 72258 | Cefuroxima Cinfa 250 mg comprimido oral | 07/2026 | [FT](https://cima.aemps.es/cima/dochtml/ft/72258/FT_72258.html) |
| 72261 | Cefuroxima Cinfa 500 mg comprimido oral | 07/2026 | [FT común](https://cima.aemps.es/cima/dochtml/ft/72258/FT_72258.html) |
| 64951 | Ceftriaxona Sala 1 g IV | 04/2024 | [FT](https://cima.aemps.es/cima/dochtml/ft/64951/FT_64951.html) |
| 64950 | Ceftriaxona Sala 2 g IV | 04/2024 | [FT común](https://cima.aemps.es/cima/dochtml/ft/64951/FT_64951.html) |
| 64978 | Ciprofloxacino SUN 500 mg comprimido oral | 07/2026 | [FT](https://cima.aemps.es/cima/dochtml/ft/64978/FT_64978.html) |

No se incorporó amoxicilina sola, presentaciones IV de otros antibióticos, ceftriaxona IM, ni ciprofloxacino 250 mg como presentación: necesitan su propia documentación. No se garantiza disponibilidad/comercialización actual en San Eloy. Las pautas habituales dependientes de indicación remiten al apartado 4.2 si no se ha construido una tabla específica. No se completa todavía el catálogo de indicaciones, contraindicaciones, monitorización o dosis de carga. No se accedió a iDoctus.

## Pruebas ejecutadas
Ejecutar desde el directorio del proyecto: `node --test tests/*.test.js` (Node 24; sin dependencias externas).
58 pruebas aprobadas: fórmula, formatos inválidos, búsqueda, fronteras clínicas exactas, métricas incompatibles, situaciones de bloqueo, trazabilidad, integración estructural y DOM simulado (manejadores de la interfaz, no un navegador real).
La revisión nueva no pudo probarse en un navegador de esta máquina porque no está disponible el ejecutable Chromium; no se ha publicado para poder probarla por URL. Queda pendiente la navegación visual real en Safari/iPhone, Chrome y revisión clínica independiente.

## Criterios antes de autorizar publicación
1. Abrir la copia offline con index.html y comprobar que las tres pestañas cargan.
2. En Ajuste renal, probar con paciente ficticio: 72 años, varón, 70 kg, creatinina 1,4; comprobar resultado ≈47,22. Cambiar creatinina a 4: debe borrar el resultado previo; recalcular ≈16,53.
3. Buscar “ciprofloxacino 400 mg IV”, “cefuroxima 750 mg” y “ceftriaxona IM”: sin coincidencia. Buscar “cefuroxima 250 mg”: elección explícita del producto.
4. Verificar límites exactos, incluyendo casos sin regla; revisar con Farmacia/segundo facultativo las fichas y la métrica renal.
5. Aclarar y completar previamente contraindicaciones, indicaciones, situaciones renal especiales, reglas de monitorización y validar el motor clínico cuando se habilite.
6. Confirmar que la rama remota no ha avanzado; crear rama de revisión con copia verificable y revisar el diff. Sólo publicar con aprobación explícita independiente.

## Restauración
El paquete de entrega contiene copia exacta de los cinco archivos originales, y un parche del cambio. La copia de trabajo tiene tres nuevos JS y dos ficheros de pruebas. Para restaurar localmente, usar la versión original completa en un directorio distinto; no borrar ni sobreescribir el remoto sin verificar su HEAD y autorización. Para el remoto, el commit de referencia original está en https://github.com/juanjosezafrasanchez/ZEloy/commit/f349bfa79a29de4347846496f950a87d7ffcd650.
