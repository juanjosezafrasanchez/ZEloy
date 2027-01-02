# MedUrg ZEloy — P2 exclusivamente intravenoso (02/01/2027)
A petición de Juanjo, se deja la vía intravenosa como única vía del módulo renal. La selección de vía desaparece y el buscador y el selector de producto se restringen a registros IV. El motor y el catálogo documental completo se conservan; ocho registros oral/IM están excluidos de la interfaz y no pueden abrirse mediante el buscador o selector. Se adjunta respaldo de la versión de todas las vías, incluyendo el nuevo catálogo de 17 registros, para restaurar el alcance de forma reversible.

## Nueve fichas visibles, cinco principios activos/combinaciones
| Producto | Concentración / presentación IV | CIMA | Fuente |
|---|---|---|---|
| Amoxicilina/ácido clavulánico Sala | 1000/200 mg | 65131 | [FT](https://cima.aemps.es/cima/dochtml/ft/65131/FichaTecnica_65131.html) |
| Amoxicilina/ácido clavulánico Sala | 2000/200 mg | 65679 | [FT](https://cima.aemps.es/cima/dochtml/ft/65679/FichaTecnica_65679.html) |
| Cefuroxima Normon | 750 mg | 62908 | [FT](https://cima.aemps.es/cima/dochtml/ft/62908/FichaTecnica_62908.html) |
| Cefuroxima Normon | 1500 mg | 62907 | [FT](https://cima.aemps.es/cima/dochtml/ft/62907/FichaTecnica_62907.html) |
| Ceftriaxona Sala | 1 g | 64951 | [FT](https://cima.aemps.es/cima/dochtml/ft/64951/FT_64951.html) |
| Ceftriaxona Sala | 2 g | 64950 | [FT común](https://cima.aemps.es/cima/dochtml/ft/64951/FT_64951.html) |
| Ciprofloxacino Normon | 200 mg/100 mL (2 mg/mL) | 62646 | [FT](https://cima.aemps.es/cima/dochtml/ft/62646/FichaTecnica_62646.html) |
| Ciprofloxacino Normon | 400 mg/200 mL (2 mg/mL) | 62646 | [FT](https://cima.aemps.es/cima/dochtml/ft/62646/FichaTecnica_62646.html) |
| Piperacilina/tazobactam Kabi | 4 g/0,5 g | 71601 | [FT](https://cima.aemps.es/cima/dochtml/ft/71601/FichaTecnica_71601.html) |

Se conservan los enlaces de consulta secundaria Vademécum para las fichas cotejadas; fuentes AEMPS primero. No se convierte CrCl absoluto a normalizado, ni se acepta TFGe como equivalente. Como no hay ningún registro IV visible de FGR absoluto en este lote, se oculta su campo de entrada, pero sigue documentado y probado en el respaldo y el motor de reglas.

## Validación técnica de esta copia
107 pruebas automáticas ejecutadas y aprobadas con Node 24, incluyendo pruebas de DOM simulado y búsqueda IV estricta, rechazo de oral/IM, selección exacta, bloqueo de métrica incompatible, conservación del respaldo y límites documentales. No se ha realizado una prueba visual real de esta revisión local en un navegador: el entorno no tiene un ejecutable Chromium utilizable. Las pruebas automáticas no avalan la prescripción. No apto para uso asistencial; todos los registros permanecen en revisión documental, no se genera una recomendación de dosis.

## Antes de publicación
Revisión en navegador real de escritorio y móvil (abrir index.html local), contraste clínico por Farmacia o segundo facultativo, revisión del formulario del centro, comprobación del commit remoto y aprobación explícita para publicar. No se ha modificado GitHub ni GitHub Pages. Se mantiene la integración original de las tres pestañas, las otras dos herramientas y el archivo de diseño original.
