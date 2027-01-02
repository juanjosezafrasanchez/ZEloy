# MedUrg ZEloy — fase P2 (2/01/2027)
Copia de trabajo local, sin publicación. Base remota f349bfa79a29de4347846496f950a87d7ffcd650 y candidato P0/P1 local. **Revisión documental; no validado para uso asistencial.** Se mantienen las tres pestañas y el código de acortar y escalas intacto.

## Diez registros nuevos, más los siete anteriores
Las reglas se han comparado con 4.2 (y 4.3, 4.4, 6.6 de acuerdo con su pertinencia). Consultas de CIMA y de su registro oficial JSON: 02/01/2027. Se comprobó nombre, vía y presentación; el estado comercial indicado en CIMA no acredita existencias en el Hospital San Eloy. Se conservan las fichas anteriores sin reclasificarlas como validadas.

| Presentación / vía | Registro | Revisión | Fuente AEMPS |
|---|---|---|---|
| Clamoxyl 500 mg cápsulas oral | 50239 | 12/2024 | [FT](https://cima.aemps.es/cima/dochtml/ft/50239/FT_50239.html) |
| Clamoxyl 1 g dispersable oral | 59133 | 07/2025 | [FT](https://cima.aemps.es/cima/dochtml/ft/59133/FT_59133.html) |
| Amoxicilina/clavulánico Sala 1000/200 mg IV | 65131 | 01/2023 | [FT](https://cima.aemps.es/cima/dochtml/ft/65131/FichaTecnica_65131.html) |
| Amoxicilina/clavulánico Sala 2000/200 mg IV | 65679 | 01/2023 | [FT](https://cima.aemps.es/cima/dochtml/ft/65679/FichaTecnica_65679.html) |
| Cefuroxima Normon 750 mg IV | 62908 | 07/2023 | [FT](https://cima.aemps.es/cima/dochtml/ft/62908/FichaTecnica_62908.html) |
| Cefuroxima Normon 1500 mg IV | 62907 | 07/2023 | [FT](https://cima.aemps.es/cima/dochtml/ft/62907/FichaTecnica_62907.html) |
| Cefuroxima Normon 750 mg IM | 62908 | 07/2023 | [FT](https://cima.aemps.es/cima/dochtml/ft/62908/FichaTecnica_62908.html) |
| Ciprofloxacino Normon 2 mg/mL, bolsa 100 mL (200 mg), IV | 62646 | 09/2026 | [FT](https://cima.aemps.es/cima/dochtml/ft/62646/FichaTecnica_62646.html) |
| Ciprofloxacino Normon 2 mg/mL, bolsa 200 mL (400 mg), IV | 62646 | 09/2026 | [FT](https://cima.aemps.es/cima/dochtml/ft/62646/FichaTecnica_62646.html) |
| Piperacilina/tazobactam Kabi 4 g/0,5 g IV | 71601 | 02/2026 | [FT](https://cima.aemps.es/cima/dochtml/ft/71601/FichaTecnica_71601.html) |

## Hallazgos críticos
- Clamoxyl expresa FGR en mL/min, no CrCl; la ficha no señala método de estimación en esa tabla. La lógica separa FGR absoluto, CrCl absoluto y CrCl normalizado, sin convertir automáticamente una TFGe. En el comprimido Clamoxyl 1 g la ranura no asegura dosis iguales.
- Amoxicilina/clavulánico 1000/200 IV: se diferencia la dosis inicial de la de mantenimiento. No se extrapola a la formulación 2000/200. Para esta última, CrCl menor de 30 limita su uso a profilaxis quirúrgica cuando se requiera perfusión; exactamente 30 mL/min no se resuelve en la ficha. La selección de rango no es prescripción.
- Cefuroxima Normon 1500: la consulta al registro CIMA 62907 enumera vías IV e IM, pero el apartado 6.6 de la ficha solo contiene instrucciones de reconstitución IV de ese vial. No se añade presentación 1500 mg IM. El registro 62908 sí documenta 750 mg IV e IM.
- Ciprofloxacino IV: fuente concreta de solución 2 mg/mL, bolsas separadas 100 y 200 mL. No se intercambia por vía oral.
- Piperacilina/tazobactam: los límites renales de la ficha son máximos sugeridos, no pautas universales; no se propone perfusión extendida sin protocolo. No se confunde piperacilina sola con la combinación.
- Al cambiar los datos del paciente se borran también las medidas renales manuales y los datos de contexto, para evitar que se reutilicen en una nueva comparación.

## Vademécum (fuente secundaria)
Cotejo puntual realizado 02/01/2027 con las páginas completas, no con la base de datos global: [Clamoxyl 500](https://www.vademecum.es/es/medicamentos/productos-comerciales/clamoxyl-500-mg-caps-dura/1021384/ficha-tecnica), [Amoxicilina/clavulánico Sala 2000/200](https://www.vademecum.es/es/medicamentos/productos-comerciales/amoxicilina-acido-clavulanico-sala-2-g-200-mg-polvo-para-perfus/1029166/ficha-tecnica) y [Cefuroxima Normon 1500](https://www.vademecum.es/es/medicamentos/productos-comerciales/cefuroxima-normon-1500-mg-polvo-para-sol-iny-y-para-perfus/1026410/ficha-tecnica). Coinciden respectivamente los datos de FGR/hemodiálisis, la restricción de 2000/200 a profilaxis con CrCl <30, y la ausencia de reconstitución IM del vial de 1500. Vademécum reproduce fichas técnicas y no constituye una segunda validación clínica independiente; las fichas de CIMA prevalecen.

## Limitaciones
No se han revisado exhaustivamente todas las indicaciones, duraciones, contraindicaciones, preparaciones, interacciones, ni esquemas necesarios en terapia renal sustitutiva continua. Las fichas son de revisión documental y no se genera una pauta individual. Falta prueba de navegador real de la copia local (no disponible ejecutable Chromium); falta validación clínica independiente y revisión frente al formulario local. No se accedió a iDoctus. No se modificó ni se publicó GitHub.
