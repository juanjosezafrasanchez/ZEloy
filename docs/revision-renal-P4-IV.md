# MedUrg ZEloy · P4 IV · 2 de enero de 2027

Candidata local de revisión documental, no publicada ni validada para uso asistencial. Conserva P3 y original. 32 presentaciones IV (20 principios activos/asociaciones), 8 registros no IV ocultos. En esta fase se incorporan 14 registros de diez principios/asociaciones, con CIMA consultado y producto comercializado según REST; no equivale a existencias de San Eloy. Se comprueba cada ficha del registro, no se extrapola entre productos. El motor localiza filas documentales, nunca calcula dosis.

## Fuentes primarias
| Producto exacto | Presentación | Registro CIMA (ficha) | Revisión |
|---|---|---|---|
| Levofloxacino Normon | 500 mg/100 mL | [69386](https://cima.aemps.es/cima/dochtml/ft/69386/FT_69386.html) | 2024-12 |
| Vancomicina Normon | 500 mg | [85652](https://cima.aemps.es/cima/dochtml/ft/85652/FT_85652.html) | 2026-01 |
| Vancomicina Normon | 1000 mg | [85651](https://cima.aemps.es/cima/dochtml/ft/85651/FT_85651.html) | 2026-01 |
| Gentamicina Braun | 240 mg/80 mL (3 mg/mL) | [63854](https://cima.aemps.es/cima/dochtml/ft/63854/FT_63854.html) | 2024-10 |
| Amikacina Normon | 500 mg/2 mL | [57012](https://cima.aemps.es/cima/dochtml/ft/57012/FT_57012.html) | 2023-06 |
| Metronidazol Normon | 500 mg/100 mL | [62224](https://cima.aemps.es/cima/dochtml/ft/62224/FT_62224.html) | 2025-10 |
| Metronidazol Normon | 1500 mg/300 mL | [62224](https://cima.aemps.es/cima/dochtml/ft/62224/FT_62224.html) | 2025-10 |
| Linezolid Normon | 600 mg/300 mL | [80679](https://cima.aemps.es/cima/dochtml/ft/80679/FT_80679.html) | 2026-05 |
| Clindamicina Normon | 300 mg/2 mL | [63667](https://cima.aemps.es/cima/dochtml/ft/63667/FT_63667.html) | 2021-07 |
| Clindamicina Normon | 600 mg/4 mL | [63669](https://cima.aemps.es/cima/dochtml/ft/63669/FT_63669.html) | 2021-07 |
| Soltrim | 160/800 mg | [54920](https://cima.aemps.es/cima/dochtml/ft/54920/FT_54920.html) | 2026-02 |
| Zitromax | 500 mg | [64834](https://cima.aemps.es/cima/dochtml/ft/64834/FT_64834.html) | 2026-05 |
| Daptomicina Cipla | 350 mg | [85751](https://cima.aemps.es/cima/dochtml/ft/85751/FT_85751.html) | 2020-10 |
| Daptomicina Cipla | 500 mg | [85752](https://cima.aemps.es/cima/dochtml/ft/85752/FT_85752.html) | 2020-10 |

## Decisiones de seguridad
- Levofloxacino: las tres columnas de la tabla renal se conservan explícitamente. La primera dosis normal se distingue del mantenimiento. 20–50: 50% por toma. 10–19: 25% por toma para basales de 500 mg; para basal 250 mg/24 h, 125 mg/48 h, es decir, 50% por toma y 25% de la dosis diaria media. Por debajo de 10, 125 mg cada 24–48 h dependiendo de columna. Aportación de Juanjo (Medimecum) utilizada como comprobación orientativa, no consultada directamente ni en sustitución de CIMA. La tabla incluye 50 aunque el encabezado menciona <50; hueco 19–20 decimales bloqueado. 125/250 mg son dosis, no bolsa comercializada de este registro.
- Vancomicina, gentamicina, amikacina: sin comparación automática; TDM y peso individual. No aplicar tabla pediátrica ni extrapolar regímenes de dosis única. Gentamicina registro elegido solo tiene frascos comercializados de 80 mL/240 mg; 100 mL no comercializado. Revisar presentaciones realmente utilizadas en San Eloy.
- Metronidazol y clindamicina: sin umbral numérico en la ficha; en clindamicina existe excepción por deterioro renal grave no cuantificada. Comparación bloqueada. Para metronidazol, la misma ficha enumera bolsas de 100/300 mL; no extrapolar tiempo exacto de perfusión.
- Linezolid: sin ajuste renal según ficha, especial precaución en ClCr <30 y hemodiálisis; no equiparar ausencia de ajuste a ausencia de riesgo.
- Soltrim: 4.2 mitad del régimen en 15–30 y no recomendado <15; 4.3 contraindica insuficiencia renal grave sin corte numérico. No inferir elegibilidad de todo intervalo 15–30; no automatizar.
- Zitromax usa TFG mL/min; no comparar con CrCl ni TFGe normalizada. Sin ajuste ≥10; <10 precaución, no pauta reducida.
- Daptomicina: corte 30 confirmado también en PDF oficial por mala codificación de símbolo en HTML. <80 beneficio debe superar riesgo; CPK y función renal. No usar para neumonía. Ajuste cada 48 h basado en PK, no ensayo clínico controlado del intervalo.

## Verificación y salida a GitHub
- 212 pruebas Node correctas, incluyendo DOM simulado, búsquedas, límites y bloqueos. Se preparó prueba Playwright (tests/renal-browser.py), pero el lanzador Chromium del entorno no encuentra el binario real; no pudo ejecutarse. Pendiente navegador de escritorio y móvil.
- index.html, acortar.html y escalas.html permanecen idénticos al original. Consultados los cuatro HTML en GitHub Pages: 200 y coinciden con la copia original de auditoría. API GitHub HEAD: f349bfa79a29de4347846496f950a87d7ffcd650 a fecha de consulta. No hay autenticación CLI y el transporte Git falla por certificado; no desactivar TLS.
- No se ha modificado GitHub. Próximos pasos: conectar GitHub con permisos del repositorio, comprobar rama de despliegue y HEAD, confirmar reversibilidad con respaldo restaurable (SHA y archivo), autorización de Juanjo para crear rama de revisión y PR sin fusionar. Revisar diff, ejecutar pruebas y comprobar pantalla móvil/escritorio; revisión clínica independiente Farmacia/PROA y confirmación de producto local. Tras aprobación explícita para fusionar, publicar y verificar web pública, conservar SHA anterior para revertir. No activar despliegue de rama de revisión ni cambiar configuración sin autorización expresa.
