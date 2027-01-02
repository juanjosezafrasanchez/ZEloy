# Modelo de datos del módulo de ajuste renal

**Estado:** diseño técnico. No contiene recomendaciones farmacológicas ni autoriza el uso clínico del módulo.

## Objetivo

Mantener cada pauta farmacológica como un registro independiente, trazable y revisable. El motor de cálculo no debe inferir dosis: únicamente mostrará una pauta si existe un registro validado y aplicable a la situación consultada.

## Estructura de cada medicamento

| Campo | Contenido |
|---|---|
| `id` | Identificador interno estable. |
| `principio_activo` | Denominación común del principio activo. |
| `sinonimos` | Variantes de búsqueda y denominaciones equivalentes verificadas. |
| `marcas` | Nombres comerciales, solo cuando estén documentados. |
| `presentaciones` | Concentración, forma farmacéutica y código identificador cuando proceda. |
| `vias` | Vías a las que se aplica la ficha (por ejemplo, IV u oral). |
| `indicacion` | Indicación clínica a la que corresponde la pauta, si condiciona el ajuste. |
| `reglas_renales` | Reglas de ajuste separadas por vía, indicación y rango de función renal. |
| `situaciones_especiales` | Diálisis, lesión renal aguda, terapia renal sustitutiva u otras exclusiones. |
| `fuentes` | Documento, organismo/editor, URL o identificador, fecha/versión y fecha de consulta. |
| `revision` | Estado de revisión, revisor y fecha de validación. |

## Regla de ajuste renal

Cada regla debe identificar expresamente:

- **Métrica:** aclaramiento de creatinina por Cockcroft–Gault (mL/min), TFGe u otra. No se deben intercambiar métricas de forma automática.
- **Límites:** umbral inferior y superior, indicando si cada extremo está incluido.
- **Acción:** sin ajuste, reducir dosis, ampliar intervalo, evitar/no recomendado, contraindicado o consultar especialista.
- **Pauta:** dosis, intervalo, vía y duración solo cuando la fuente lo especifique.
- **Dosis de carga:** indicar expresamente si se modifica, no se modifica o si la fuente no lo aclara.
- **Condiciones:** indicación, gravedad, infección, niveles plasmáticos, modalidad de diálisis u otros factores que cambien la pauta.

No se debe rellenar un campo desconocido mediante suposición. Un dato no documentado se representa como no disponible y no se genera una recomendación.

## Ejemplo ilustrativo de estructura (sin fármaco ni dosis reales)

```json
{
  "id": "ejemplo-no-clinico",
  "principio_activo": "EJEMPLO",
  "vias": ["IV"],
  "indicacion": "indicación documentada",
  "reglas_renales": [
    {
      "metrica": "CrCl_Cockcroft_Gault",
      "unidad": "mL/min",
      "min": 0,
      "min_inclusivo": true,
      "max": 10,
      "max_inclusivo": false,
      "accion": "consultar_especialista",
      "pauta": null,
      "dosis_carga": "no_especificada_en_fuente",
      "condiciones": []
    }
  ],
  "fuentes": [
    {
      "tipo": "ficha_tecnica",
      "organismo": "AEMPS",
      "documento": "pendiente de identificar",
      "url": null,
      "version": null,
      "fecha_documento": null,
      "fecha_consulta": null
    }
  ],
  "revision": {
    "estado": "pendiente",
    "fecha_validacion": null
  }
}
```

Este ejemplo es exclusivamente estructural. No representa una pauta para ningún medicamento.

## Estados editoriales

- `pendiente`: registro creado, todavía no comprobado.
- `en_revision`: fuentes localizadas; falta contraste o validación.
- `validado`: fuente primaria comprobada y pauta revisada.
- `obsoleto`: sustituido por una versión posterior.
- `retirado`: no debe mostrarse en búsquedas clínicas.

Solo los registros `validado` y vigentes podrán alimentar el buscador. Si dos fuentes discrepan, el registro queda bloqueado para revisión; la aplicación no elegirá una pauta por su cuenta.

## Criterios de seguridad

1. No mostrar dosis si falta una fuente identificable o la regla no cubre el resultado calculado.
2. No extrapolar entre vías, indicaciones, formulaciones o métricas renales.
3. No aplicar automáticamente una pauta de insuficiencia renal crónica a lesión renal aguda o diálisis.
4. Mostrar fuente, fecha y limitaciones junto a cada resultado.
5. Registrar cambios y revisiones para poder reconstruir qué recomendación estaba vigente.
6. Mantener separada la calculadora de aclaramiento del motor de reglas farmacológicas.
7. Antes de cualquier uso asistencial, realizar validación clínica y técnica formal, además de valorar la normativa aplicable al software sanitario.

## Fuentes de partida

La incorporación de pautas deberá basarse prioritariamente en fichas técnicas autorizadas de CIMA/AEMPS y documentación oficial aplicable. iDoctus podrá utilizarse como fuente secundaria de consulta y contraste por el usuario, sin copiar ni reproducir su base de datos.
