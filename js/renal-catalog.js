/* MedUrg ZEloy — catálogo documental. No es un motor de prescripción.
   Cada registro identifica un producto concreto. Revisión clínica independiente pendiente. */
(function(root,factory){
  const value=factory();
  if(typeof module==='object'&&module.exports) module.exports=value;
  else root.ZEloyRenalCatalog=value;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const review={estado:'en_revision',contraste_documental:'realizado',fecha_consulta:'2027-01-02',fecha_validacion:null,revisor_clinico:null};
  // Vademécum reproduce fichas técnicas: cotejo secundario, no validación independiente.
  const secondary={
    '88779':{url:'https://www.vademecum.es/es/medicamentos/productos-comerciales/meropenem-qilu-500-mg-polvo-para-sol-iny-y-para-perfus/1525921/ficha-tecnica',detalle:'Coincide el intervalo de 24 h para ClCr <10 mL/min.'},
    '83978':{url:'https://www.vademecum.es/es/medicamentos/productos-comerciales/ertapenem-cipla-1-g-polvo-para-concentr-para-sol-para-perfusion/1523888/ficha-tecnica',detalle:'Coincide la ausencia de pauta por insuficiencia renal avanzada o hemodiálisis.'},
    '50239':{url:'https://www.vademecum.es/es/medicamentos/productos-comerciales/clamoxyl-500-mg-caps-dura/1021384/ficha-tecnica',detalle:'Coinciden los límites de FGR y el texto de hemodiálisis.'},
    '65679':{url:'https://www.vademecum.es/es/medicamentos/productos-comerciales/amoxicilina-acido-clavulanico-sala-2-g-200-mg-polvo-para-perfus/1029166/ficha-tecnica',detalle:'Coincide la restricción a profilaxis quirúrgica para CrCl <30.'},
    '62907':{url:'https://www.vademecum.es/es/medicamentos/productos-comerciales/cefuroxima-normon-1500-mg-polvo-para-sol-iny-y-para-perfus/1026410/ficha-tecnica',detalle:'Coincide el apartado 6.6: no aporta reconstitución IM del vial de 1500 mg.'}
  };
  const source=(registro,url,revision)=>({organismo:'AEMPS / CIMA',registro,url,fecha_revision:revision,seccion:'4.2 (y 4.3–4.4 cuando procede)',detalle_url:'https://cima.aemps.es/cima/publico/detalle.html?nregistro='+registro,metadatos_consultados:'2027-01-02',secundaria:secondary[registro]?{...secondary[registro],fuente:'Vademécum',fecha_consulta:'2027-01-02'}:null});
  const base=(id,principio,aliases,marca,forma,dosis,via,metrica,fuente,pesoMin,extra)=>({
    id,principio,aliases,marca,forma,dosis,via,metrica,fuente,pesoMin,revision:{...review},
    dosis_carga:'No individualizada en esta ficha de consulta; comprobar apartado 4.2.',
    ...extra
  });
  const r=(min,max,minInc,maxInc,label,text,action='referencia')=>({min,max,minInc,maxInc,label,text,action});
  const oral='oral', iv='iv', abs='crcl_absoluto',norm='crcl_normalizado';
  const a500=base('amc-sandoz-500-125','Amoxicilina / ácido clavulánico',
    ['amoxicilina clavulanico','amoxicilina acido clavulanico','amoxicilina clavulanato','amoxicilina y acido clavulanico'],
    'Amoxicilina/ácido clavulánico Sandoz','Comprimidos recubiertos','500/125 mg',oral,abs,
    source('62802','https://cima.aemps.es/cima/dochtml/ft/62802/FichaTecnica_62802.html','2026-02'),40,{
    habitual:'500/125 mg cada 8 h en pacientes de ≥40 kg; la elección depende del foco y gravedad.',
    reglas:[
      r(30,null,false,false,'>30','Sin ajuste renal en esta presentación.'),
      r(10,30,true,true,'10–30','500/125 mg cada 12 h.'),
      r(0,10,true,false,'<10','500/125 mg cada 24 h.')
    ],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'500/125 mg cada 24 h, con otra dosis de 500/125 mg durante la sesión y una al terminarla.'}],
    notas:['No extrapolar a 875/125 mg, suspensión, sobres ni vía IV.','Los comprimidos de esta presentación no deben partirse.','Revisar alergia a betalactámicos, antecedentes de hepatotoxicidad por la combinación y función hepática.']
  });
  const a875=base('amc-sandoz-875-125',a500.principio,a500.aliases,a500.marca,a500.forma,'875/125 mg',oral,abs,
    source('66423','https://cima.aemps.es/cima/dochtml/ft/66423/FichaTecnica_66423.html','2026-02'),40,{
    habitual:'875/125 mg cada 12 h como dosis estándar; cada 8 h es la dosis superior contemplada para determinadas infecciones (consultar 4.2).',
    reglas:[
      r(30,null,false,false,'>30','Sin ajuste renal de esta formulación.'),
      r(0,30,true,false,'<30','No recomendada la formulación 7:1: la ficha no establece pautas de ajuste.','no_recomendado')
    ],
    especiales:[],notas:['CrCl exactamente 30 mL/min: la redacción de la ficha usa >30 y <30; requiere aclaración, no se asigna regla.','La ranura facilita la deglución; no garantiza mitades de igual dosis.','No sustituir automáticamente por 500/125 mg ni otra proporción.']
  });
  const cefurox=(id,registro,dosis)=>base(id,'Cefuroxima axetilo',['cefuroxima','cefuroxima axetilo'],'Cefuroxima Cinfa','Comprimidos recubiertos',dosis,oral,norm,
    source(registro,'https://cima.aemps.es/cima/dochtml/ft/72258/FT_72258.html','2026-07'),40,{
    habitual:'Tabla 1 (≥40 kg): 250 mg cada 12 h para faringoamigdalitis, sinusitis, cistitis, pielonefritis e infección cutánea no complicada; 500 mg cada 12 h para otitis media, exacerbación de bronquitis crónica y enfermedad de Lyme. Comprobar indicación y duración.',
    reglas:[
      r(30,null,true,false,'≥30','Mantener la dosis individual estándar cada 12 h.'),
      r(10,29,true,true,'10–29','Mantener la dosis individual estándar, cada 24 h.'),
      r(0,10,true,false,'<10','Mantener la dosis individual estándar, cada 48 h.')
    ],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'Una dosis individual estándar al término de cada sesión.'}],
    notas:['La tabla 3 expresa CrCl en mL/min/1,73 m²; no equivale automáticamente al Cockcroft–Gault absoluto ni a TFGe.','La ficha utiliza el intervalo 10–29; valores decimales >29 y <30 no se asignan automáticamente.','La dosis individual se elige por indicación; no asumir que la presentación elegida permite todas las dosis.','Comprimidos y suspensión no son intercambiables mg por mg. No aplicar esta ficha a cefuroxima IV.','La seguridad y eficacia en insuficiencia renal no están establecidas según la ficha.']
  });
  const ceftria=(id,registro,dosis)=>base(id,'Ceftriaxona',['ceftriaxona'],'Ceftriaxona Sala','Polvo para solución inyectable y para perfusión',dosis,iv,abs,
    source(registro,'https://cima.aemps.es/cima/dochtml/ft/64951/FT_64951.html','2024-04'),50,{
    habitual:'La pauta IV depende de indicación, gravedad y sensibilidad. Consultar tabla de posología de 4.2; no se genera una dosis estándar única.',
    condicion:'funcion_hepatica_conservada',
    reglas:[
      r(10,null,true,false,'≥10 con función hepática conservada','No se requiere reducción por insuficiencia renal aislada.'),
      r(0,10,true,false,'<10 con función hepática conservada','No superar 2 g de ceftriaxona al día.','limite_maximo')
    ],
    especiales:[{modalidad:'Hemodiálisis / diálisis peritoneal',texto:'No se precisa suplemento tras la diálisis; se requiere vigilancia clínica.'}],
    notas:['Esta fuente identifica los viales IV de 1 y 2 g; no respalda seleccionar la vía IM.','Si coexiste disfunción hepática y renal grave, requiere vigilancia estrecha de eficacia y seguridad; no aplicar la regla de insuficiencia renal aislada.','Vigilar manifestaciones de encefalopatía, especialmente en personas mayores con insuficiencia renal grave.','Consultar incompatibilidad con soluciones IV que contienen calcio en 4.2 y 4.4.']
  });
  const cipro=base('cipro-sun-500','Ciprofloxacino',['ciprofloxacino'],'Ciprofloxacino SUN','Comprimidos recubiertos','500 mg',oral,norm,
    source('64978','https://cima.aemps.es/cima/dochtml/ft/64978/FT_64978.html','2026-07'),null,{
    habitual:'Posología inicial y de mantenimiento según infección, gravedad, sensibilidad y función renal: consultar 4.2.',
    reglas:[
      r(60,null,false,false,'>60','Consultar posología habitual según indicación.'),
      r(30,60,true,true,'30–60','250–500 mg cada 12 h (rango de la ficha).'),
      r(0,30,true,false,'<30','250–500 mg cada 24 h (rango de la ficha).')
    ],
    especiales:[
      {modalidad:'Hemodiálisis intermitente',texto:'Rango de la ficha: 250–500 mg cada 24 h, después de la sesión.'},
      {modalidad:'Diálisis peritoneal',texto:'Rango de la ficha: 250–500 mg cada 24 h.'}
    ],
    notas:['La presentación documentada contiene 500 mg y no se acredita división en dos dosis iguales. La dosis de 250 mg exige una presentación adecuada y verificada.','La tabla usa CrCl normalizado por 1,73 m², no el aclaramiento absoluto ni automáticamente la TFGe.','No extrapolar a ciprofloxacino IV.','Revisar las restricciones de uso de fluoroquinolonas y el riesgo de tendinopatía (especialmente en insuficiencia renal); revisar contraindicaciones e interacciones.']
  });
  // P2: nuevas fichas documentales. No se extrapolan entre productos o vías.
  const amox=(id,registro,dosis,forma,fecha,capsule)=>base(id,'Amoxicilina',['amoxicilina','clamoxyl'],'Clamoxyl',forma,dosis,oral,'gfr_absoluto',
    source(registro,'https://cima.aemps.es/cima/dochtml/ft/'+registro+'/FT_'+registro+'.html',fecha),40,{
    busqueda_dosis:dosis==='1 g'?['1000 mg']:[],
    habitual:'Según foco y gravedad. Ejemplos de 4.2 para ≥40 kg: neumonía comunitaria 500 mg–1 g cada 8 h; otitis media o faringoamigdalitis 500 mg cada 8 h o 750 mg–1 g cada 12 h (ajustar según gravedad y ficha completa).',
    reglas:[
      r(30,null,false,false,'>30','No exige reducción por función renal en la tabla.'),
      r(10,30,true,true,'10–30','Límite posológico: 500 mg por toma, cada 12 h.','limite_maximo'),
      r(0,10,true,false,'<10','Límite de 500 mg en 24 h.','limite_maximo')
    ],
    especiales:[
      {modalidad:'Hemodiálisis intermitente (adultos y niños >40 kg)',texto:'500 mg cada 24 h, con 500 mg adicionales antes y otros 500 mg después de la sesión.'},
      {modalidad:'Diálisis peritoneal',texto:'No superar 500 mg en 24 h.'}
    ],
    notas:['Esta ficha expresa FGR en mL/min sin indicar método de estimación en la tabla. No sustituir automáticamente por CrCl ni TFGe normalizada.',
      capsule?'Comprobar el modo de administración de las cápsulas en 4.2.':'La ranura del comprimido de 1 g facilita la deglución; no asegura dos dosis iguales. Para 500 mg, emplear una presentación que permita esa dosis.',
      'No confundir con amoxicilina/clavulánico. Revisar hipersensibilidad a betalactámicos, función hepática y riesgo de cristaluria.']
  });
  const aiv1000=base('amc-sala-1000-200-iv',a500.principio,a500.aliases,'Amoxicilina/ácido clavulánico Sala','Polvo para solución inyectable y para perfusión','1000/200 mg',iv,abs,
    source('65131','https://cima.aemps.es/cima/dochtml/ft/65131/FichaTecnica_65131.html','2023-01'),40,{
    busqueda_dosis:['1 g/200 mg','1000 mg/200 mg'],
    habitual:'Tratamiento de infecciones de 4.1: 1000/200 mg cada 8 h. Profilaxis quirúrgica: consultar pauta separada en 4.2.',
    dosis_carga:'Para los rangos renales de 10–30 y <10 mL/min, y hemodiálisis: la ficha contempla 1000/200 mg de dosis inicial.',
    reglas:[
      r(30,null,false,false,'>30','No requiere modificación renal de la pauta habitual.'),
      r(10,30,true,true,'10–30','Inicio 1000/200 mg; mantenimiento 500/100 mg cada 12 h.'),
      r(0,10,true,false,'<10','Inicio 1000/200 mg; mantenimiento 500/100 mg cada 24 h.')
    ],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'Inicio 1000/200 mg; después 500/100 mg cada 24 h y otra dosis de 500/100 mg al terminar la sesión.'}],
    notas:['Proporción 5:1. No intercambiar con la de 2000/200 mg (10:1). El mantenimiento de 500/100 mg exige preparación/presentación apropiada según Farmacia y ficha; no asumir fraccionamiento o conservación del vial.',
      'Vía IV: inyección lenta 3–4 min o perfusión 30–40 min según 4.2; no vía IM.','Hipersensibilidad a betalactámicos y antecedentes de hepatotoxicidad por la asociación: revisar 4.3.']
  });
  const aiv2000=base('amc-sala-2000-200-iv',a500.principio,a500.aliases,'Amoxicilina/ácido clavulánico Sala','Polvo para solución para perfusión','2000/200 mg',iv,abs,
    source('65679','https://cima.aemps.es/cima/dochtml/ft/65679/FichaTecnica_65679.html','2023-01'),40,{
    busqueda_dosis:['2 g/200 mg','2000 mg/200 mg'],
    habitual:'Para tratamiento, esta presentación permite 2000/200 mg cada 12 h; en infección muy grave la ficha contempla hasta 2000/200 mg cada 8 h. Profilaxis quirúrgica: pauta separada en 4.2.',
    reglas:[
      r(30,null,false,false,'>30','No requiere ajuste renal según ficha.'),
      r(0,30,true,false,'<30','Uso limitado a profilaxis quirúrgica cuando se requiera perfusión. No utilizar esta regla como pauta de tratamiento de una infección.','restriccion_indicacion')
    ],
    especiales:[],notas:['Proporción 10:1. La redacción deja sin cubrir exactamente 30 mL/min (>30 frente a <30); no asignar pauta.','Administrar mediante perfusión IV de 30–40 min, no por vía IM.','No extrapolar la dosificación de 1000/200 mg. Revisar hipersensibilidad a betalactámicos, antecedentes de hepatotoxicidad por la combinación y función hepática.']
  });
  const cefuroxPar=(id,registro,dosis,via,forma)=>base(id,'Cefuroxima sódica',['cefuroxima','cefuroxima sodica'],'Cefuroxima Normon',forma,dosis,via,norm,
    source(registro,'https://cima.aemps.es/cima/dochtml/ft/'+registro+'/FichaTecnica_'+registro+'.html','2023-07'),40,{
    busqueda_dosis:dosis==='1500 mg'?['1,5 g','1.5 g']:[],
    habitual:via==='im'?'Para indicaciones en que 4.2 permite IM: 750 mg cada 8 h en neumonía comunitaria/exacerbación bronquítica; consultar otras indicaciones y condiciones de administración. La pauta de infección grave indicada como IV no se traslada a IM.':
      'Según 4.2: 750 mg cada 8 h en neumonía comunitaria/exacerbación bronquítica; 1500 mg cada 8 h en IU complicada. En infección grave, 750 mg cada 6 h o 1500 mg cada 8 h IV. Consultar tabla completa y profilaxis.',
    reglas:[
      r(20,null,false,false,'>20','La ficha no reduce la dosis estándar (750–1500 mg cada 8 h); comprobar la pauta por indicación y vía.'),
      r(10,20,true,true,'10–20','750 mg cada 12 h.'),
      r(0,10,true,false,'<10','750 mg cada 24 h.')
    ],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'Otra dosis de 750 mg por la vía IV o IM autorizada al terminar cada sesión.'}],
    notas:['CrCl normalizado en mL/min/1,73 m²; no usar directamente el CrCl absoluto de Cockcroft–Gault ni TFGe.',
      'La tabla de 4.2 también contempla modalidades concretas CAVH/HF y uso intraperitoneal: no se incorporan como pauta automática de terapia renal sustitutiva continua o diálisis peritoneal.',
      'No extrapolar a cefuroxima axetilo oral. Comprobar la presentación de 750 mg cuando esa sea la dosis requerida.',
      via==='im'?'IM profunda según 4.2/6.6; verificar indicación y técnica específicas.':'Inyección IV 3–5 min o perfusión 30–60 min según presentación e instrucciones 4.2/6.6.',
      'Comprobar hipersensibilidad a cefalosporinas/betalactámicos y toxicidad renal concomitante.',...(dosis==='1500 mg'?['El registro CIMA 62907 enumera IV e IM, pero el apartado 6.6 de la ficha solo documenta reconstitución IV de ese vial. No se ofrece la presentación 1500 mg por vía IM hasta aclararlo.']:[])]
  });
  const ciproIv=(id,dosis,contenido)=>base(id,'Ciprofloxacino',['ciprofloxacino'],'Ciprofloxacino Normon','Solución para perfusión 2 mg/mL',dosis,iv,norm,
    source('62646','https://cima.aemps.es/cima/dochtml/ft/62646/FichaTecnica_62646.html','2026-09'),null,{
    busqueda_dosis:[contenido,'2 mg/ml'],
    habitual:'Posología según infección, gravedad y sensibilidad: p. ej., infección respiratoria baja 400 mg cada 8–12 h. Consultar tabla de indicaciones de 4.2.',
    dosis_carga:'La tabla renal de 4.2 contempla dosis iniciales y de mantenimiento; no establece una carga diferenciada general.',
    reglas:[
      r(60,null,false,false,'>60','Consultar posología habitual de la indicación.'),
      r(30,60,true,true,'30–60','Rango IV de 200–400 mg cada 12 h.'),
      r(0,30,true,false,'<30','Rango IV de 200–400 mg cada 24 h.')
    ],
    especiales:[
      {modalidad:'Hemodiálisis intermitente',texto:'200–400 mg cada 24 h, después de la sesión.'},
      {modalidad:'Diálisis peritoneal',texto:'200–400 mg cada 24 h.'}
    ],
    notas:['No extrapolar a comprimidos. La ficha identifica bolsas de 100 y 200 mL (200 y 400 mg respectivamente). Seleccionar la bolsa adecuada a la dosis prescrita.',
      'Perfusión IV: 30 min para 200 mg y 60 min para 400 mg. Cada 100 mL contienen 354 mg de sodio.',
      'CrCl normalizado por 1,73 m²; no intercambiar métricas. Tizanidina concomitante contraindicada; revisar riesgos y restricciones de fluoroquinolonas.']
  });
  const pip=base('pip-tazo-kabi-4-05-iv','Piperacilina / tazobactam',['piperacilina tazobactam'],'Piperacilina/Tazobactam Kabi','Polvo para solución para perfusión','4 g/0,5 g',iv,abs,
    source('71601','https://cima.aemps.es/cima/dochtml/ft/71601/FichaTecnica_71601.html','2026-02'),null,{
    busqueda_dosis:['4000 mg/500 mg','4g/0,5g','4,5 g'],
    habitual:'4 g/0,5 g cada 8 h en IU complicada, intraabdominal y piel/tejidos blandos; cada 6 h en neumonía grave o fiebre neutropénica bacteriana según 4.2.',
    reglas:[
      r(40,null,false,false,'>40','No requiere ajuste por función renal.'),
      r(20,40,true,true,'20–40','Máximo sugerido: 4 g/0,5 g cada 8 h.','limite_maximo'),
      r(0,20,true,false,'<20','Máximo sugerido: 4 g/0,5 g cada 12 h.','limite_maximo')
    ],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'Añadir 2 g/0,25 g de piperacilina/tazobactam al final de cada sesión; comprobar preparación y pauta base.'}],
    notas:['Los intervalos de ajuste representan máximos sugeridos, no una pauta obligatoria. Vigilar toxicidad y ajustar según contexto.',
      'La ficha recoge perfusión IV de 30 minutos; no extrapolar a perfusión extendida/continua sin protocolo validado. Un vial contiene 224 mg de sodio.',
      'Revisar hipersensibilidad a betalactámicos y función renal. La ficha advierte del posible aumento de lesión renal aguda con vancomicina concomitante.']
  });
  // P3: cada registro se contrastó con su propia ficha CIMA; no se transfiere entre marcas.
  const ft=(registro,fecha)=>source(registro,'https://cima.aemps.es/cima/dochtml/ft/'+registro+'/FT_'+registro+'.html',fecha);
  const gramAliases=dosis=>dosis==='1 g'?['1000 mg']:dosis==='2 g'?['2000 mg']:dosis==='500 mg'?['0,5 g','0.5 g']:[];
  const cefotax=(id,registro,dosis,forma)=>base(id,'Cefotaxima',['cefotaxima'],'Cefotaxima Normon',forma,dosis,iv,abs,ft(registro,'2024-06'),null,{
    busqueda_dosis:gramAliases(dosis),
    habitual:'Adultos: habitualmente 1–2 g cada 12 h; en infecciones graves la ficha contempla hasta 12 g/día repartidos según gravedad (tabla 4.2).',
    dosis_carga:'En CrCl <10 mL/min, administrar primero la dosis inicial normal; ajustar el mantenimiento.',
    reglas:[r(10,null,true,false,'≥10','El apartado renal de esta ficha no especifica reducción en este rango; elegir pauta por indicación.'),r(0,10,true,false,'<10','Reducir a la mitad la dosis habitual de mantenimiento, sin modificar su intervalo.')],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'1–2 g/día según gravedad. El día de diálisis, administrar después de la sesión.'},{modalidad:'Diálisis peritoneal',texto:'1–2 g/día según gravedad; no se elimina mediante esta modalidad.'}],
    notas:['No extrapolar a otras marcas: sus umbrales pueden diferir. No emplear por vía IV preparados con lidocaína para IM.','Inyección IV lenta de 3–5 min; perfusión rápida de unos 20 min o lenta de 50–60 min según ficha. La inyección rápida por CVC se asocia a arritmias potencialmente mortales.','Vigilar encefalopatía y toxicidad neurológica, especialmente con insuficiencia renal. Verificar preparación de la dosis en 6.6.']
  });
  const ceftaz=(id,registro,dosis)=>base(id,'Ceftazidima',['ceftazidima','ceftazidima alfagem'],'Alfagem','Polvo para solución inyectable y para perfusión',dosis,iv,abs,ft(registro,'2026-06'),40,{
    busqueda_dosis:gramAliases(dosis),
    habitual:'Administración intermitente en ≥40 kg: según indicación, p. ej. 1–2 g cada 8–12 h en IU complicada; 2 g cada 8 h en neutropenia febril, meningitis o neumonía nosocomial. Consultar tabla completa.',
    dosis_carga:'En insuficiencia renal, la tabla intermitente contempla 1 g de dosis inicial; no confundir con carga de perfusión continua.',
    reglas:[r(50,null,false,false,'>50','Consultar pauta habitual intermitente según indicación.'),r(31,50,true,true,'31–50','1 g cada 12 h.'),r(16,30,true,true,'16–30','1 g cada 24 h.'),r(6,15,true,true,'6–15','500 mg cada 24 h.'),r(0,5,true,false,'<5','500 mg cada 48 h.')],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'Repetir la dosis de mantenimiento establecida en la tabla tras cada sesión.'},{modalidad:'Diálisis peritoneal',texto:'La ficha permite uso IV, pero no se infiere una pauta IV específica de la pauta intraperitoneal.'}],
    notas:['Solo administración IV intermitente. La perfusión continua tiene tabla y carga diferentes; no se incorporan a esta comparación.','Los intervalos literales no cubren 5–<6 ni decimales entre 15–16 y 30–31; no se redondean.','En infecciones graves, la ficha contempla aumentar dosis unitaria un 50 % o aumentar frecuencia bajo monitorización; no automatizar. En mayores de 80 años, habitualmente no superar 3 g/día.','Revisar neurotoxicidad, hipersensibilidad y preparación de dosis inferiores al vial según 6.6.']
  });
  const cefep=(id,registro,dosis)=>base(id,'Cefepima',['cefepima'],'Cefepima Normon','Polvo y disolvente para solución inyectable y para perfusión',dosis,iv,abs,ft(registro,null),40,{
    busqueda_dosis:gramAliases(dosis),pesoMinExclusivo:true,
    habitual:'Adultos de >40 kg: 1 g cada 12 h (leve/moderada); 2 g cada 12 h (grave); 2 g cada 8 h (extremadamente grave o potencialmente mortal), según tabla 4.2. Cada fila renal siguiente identifica la pauta basal correspondiente.',
    dosis_carga:'En disfunción renal sin diálisis, iniciar con la dosis habitual de función renal normal.',
    reglas:[r(50,null,false,false,'>50','Pauta habitual según indicación.'),r(30,50,true,true,'30–50','Basal 2 g/8 h → 2 g/12 h; basal 2 g/12 h → 2 g/24 h; basal 1 g/12 h → 1 g/24 h.'),r(11,29,true,true,'11–29','Basal 2 g/8 h → 2 g/24 h; basal 2 g/12 h → 1 g/24 h; basal 1 g/12 h → 500 mg/24 h.'),r(0,10,true,true,'≤10','Basal 2 g/8 h → 1 g/24 h; basal 2 g/12 h → 500 mg/24 h; basal 1 g/12 h → 250 mg/24 h.')],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'1 g el primer día, luego 500 mg/día salvo neutropenia febril (la ficha no concreta aquí su mantenimiento; consultar especialista). En día de diálisis, administrar después de la sesión.'},{modalidad:'Diálisis peritoneal ambulatoria continua',texto:'Dosis habitual según indicación, con intervalo de 48 h.'}],
    notas:['La tabla usa ClCr por Cockcroft con creatinina estable. No clasificar decimales entre 10–11 o 29–30.','La dosis habitual no es el contenido del vial; la tabla no selecciona una pauta basal. No extrapolar a Cefepima Sala.','El apartado 10 de esta ficha electrónica no aporta fecha de revisión; no se sustituye por fecha de autorización.','Inyección IV en 3–5 min o perfusión corta de 30 min. Vigilar neurotoxicidad, convulsiones y encefalopatía, especialmente si hay deterioro renal. Verificar preparación de 250/500 mg según 6.6.']
  });
  const mero=(id,registro,dosis)=>base(id,'Meropenem',['meropenem'],'Meropenem Qilu','Polvo para solución inyectable y para perfusión',dosis,iv,abs,ft(registro,'2026-03'),null,{
    busqueda_dosis:gramAliases(dosis),
    habitual:'En adultos la unidad de dosis habitual se decide por indicación: 500 mg, 1 g o 2 g cada 8 h (4.2). Unidad de dosis no significa vial; verificar indicación y sensibilidad.',
    reglas:[r(51,null,true,false,'≥51','Unidad de dosis habitual cada 8 h según indicación.'),r(26,50,true,true,'26–50','Unidad de dosis completa cada 12 h.'),r(10,25,true,true,'10–25','Mitad de la unidad de dosis habitual cada 12 h.'),r(0,10,true,false,'<10','Mitad de la unidad de dosis habitual cada 24 h.')],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'Se elimina por hemodiálisis; administrar la dosis necesaria al finalizar el ciclo.'},{modalidad:'Diálisis peritoneal',texto:'No hay recomendaciones posológicas establecidas.'}],
    notas:['Datos limitados para ajuste de unidad basal de 2 g. No se asigna regla entre 25–26 ni >50 y <51 (el texto general dice <51 para ajuste).','No extrapolar a Meropenem Kabi: su ficha consultada expresa un intervalo distinto para CrCl <10; requiere aclaración.','Perfusión IV de 15–30 min o inyección IV en unos 5 min hasta 1 g; datos limitados para bolo de 2 g. No se valida aquí perfusión prolongada.','Evitar asociación con ácido valproico/valproato; vigilar convulsiones y alergia a betalactámicos. Verificar preparación conforme a 6.6.']
  });
  const erta=base('erta-cipla-1g-iv','Ertapenem',['ertapenem'],'Ertapenem Cipla','Polvo para concentrado para solución para perfusión','1 g',iv,norm,ft('83978','2025-10'),null,{
    busqueda_dosis:['1000 mg'],
    habitual:'Tratamiento en adultos: 1 g IV cada 24 h. Profilaxis de cirugía colorrectal programada: pauta única separada de 4.2.',
    reglas:[r(30,null,false,false,'>30','No requiere ajuste de dosis según ficha.'),r(0,30,true,true,'≤30','La ficha indica no utilizar en insuficiencia renal grave/avanzada por datos insuficientes; no establece pauta reducida.','no_recomendado')],
    especiales:[{modalidad:'Hemodiálisis intermitente',texto:'No utilizar según ficha por insuficiencia de datos de seguridad y eficacia.'}],
    notas:['La ficha expresa ClCr normalizado por 1,73 m². El apartado 5.2 define insuficiencia renal grave como 5–30; no aporta una pauta para valores inferiores.','No importar regímenes de 500 mg/día de fichas de otros países. No confundir no recomendado con contraindicación formal.','Perfusión IV de 30 min. Revisar neurotoxicidad, convulsiones, alergia a betalactámicos e interacción con valproato.']
  });
  // P4 IV: fármacos con TDM y reglas sin umbral numérico no tienen comparación automática.
  const levo=base('levo-normon-500-iv','Levofloxacino',['levofloxacino'],'Levofloxacino Normon','Solución para perfusión 5 mg/mL','500 mg/100 mL',iv,abs,ft('69386','2024-12'),null,{
    busqueda_dosis:['500 mg','5 mg/ml'],
    habitual:'Según indicación: 500 mg cada 24 h en pielonefritis, ITU complicada o prostatitis; 500 mg cada 24 o 12 h en neumonía comunitaria o infección complicada de piel/tejidos blandos. La tabla renal contiene además una columna basal de 250 mg/24 h, que no figura como pauta habitual de las indicaciones IV de esta ficha.',
    dosis_carga:'La dosis inicial de la tabla es la dosis basal (250 mg, 500 mg o 500 mg, respectivamente); las filas muestran el mantenimiento posterior.',
    reglas:[r(50,null,false,false,'>50','Pauta habitual según indicación.'),r(20,50,true,true,'20–50','Basal 250 mg/24 h → 125 mg/24 h; basal 500 mg/24 h → 250 mg/24 h; basal 500 mg/12 h → 250 mg/12 h.'),r(10,19,true,true,'10–19','Basal 250 mg/24 h → 125 mg/48 h; basal 500 mg/24 h → 125 mg/24 h; basal 500 mg/12 h → 125 mg/12 h.'),r(0,10,true,false,'<10','Basal 250 mg/24 h → 125 mg/48 h; basal 500 mg/24 h → 125 mg/24 h; basal 500 mg/12 h → 125 mg/24 h.')],
    especiales:[{modalidad:'Hemodiálisis y diálisis peritoneal ambulatoria continua',texto:'La ficha las incluye en la fila <10 y no precisa suplemento después de la sesión. No seleccionar automáticamente la pauta en diálisis.'}],
    notas:['En 20–50, cada toma de mantenimiento es el 50 % de la basal. En 10–19, cada toma de las columnas de 500 mg es el 25 % de la basal y conserva intervalo; en la columna de 250 mg/24 h son 125 mg/48 h (50 % por toma y 25 % de dosis diaria media). Para <10 no usar un porcentaje único. La tabla incluye 50 aunque el encabezado dice <50; se conserva el límite de la tabla, con esta advertencia. No clasificar 19–20 decimales (p. ej. 19,5).','Bolsa de 100 mL/500 mg; 125 y 250 mg son dosis, no otras presentaciones comerciales de este registro. Verificar técnica de preparación y eliminación de remanente en Farmacia.','Perfusión lenta: al menos 30 min para 250 mg y 60 min para 500 mg; no extrapolar un tiempo a 125 mg.','Solo usar para indicaciones autorizadas bajo las restricciones de fluoroquinolonas. Revisar QT, tendinopatía, neuropatía, miastenia, interacciones y contraindicaciones.']
  });
  const vanco=(id,registro,dosis)=>base(id,'Vancomicina',['vancomicina'],'Vancomicina Normon','Polvo para concentrado para solución para perfusión',dosis,iv,abs,ft(registro,'2026-01'),null,{
    busqueda_dosis:dosis==='1000 mg'?['1 g']:[],soloConsulta:'Requiere individualización por peso, exposición y monitorización de niveles (TDM); no se destaca una pauta por aclaramiento.',
    habitual:'Perfusión intermitente en adultos: 15–20 mg/kg de peso corporal total cada 8–12 h (máximo 2 g por dosis); ajustar después según niveles séricos, indicación y función renal.',
    dosis_carga:'En insuficiencia renal leve/moderada, no reducir dosis inicial. En enfermedad grave la ficha contempla carga de 25–30 mg/kg; en pacientes críticos con insuficiencia renal no reducir la dosis inicial de 25–30 mg/kg.',
    reglas:[r(20,49,true,true,'ClCr 20–49','La ficha contempla dosis inicial de 15–20 mg/kg que se puede administrar cada 24 h; no constituye una pauta individual ni sustituye TDM.'),r(0,20,true,false,'ClCr <20','Pauta individualizada por niveles séricos y función renal residual; puede ser necesario esperar niveles antes de redosificar.')],
    especiales:[{modalidad:'Hemodiálisis intermitente / terapia continua',texto:'Depende de modalidad, membrana, función residual y concentraciones; las membranas de alto flujo y CRRT aumentan eliminación; puede precisar reemplazo después de HD.'}],
    notas:['La ficha denomina TFGe a una fórmula de Cockcroft–Gault adulta; no utilizar TFGe de laboratorio como si fuera ClCr. No aplicar tabla pediátrica al adulto.','La fuente no establece una tabla adulta completa de intervalos. No se asigna regla automáticamente. TDM basado en exposición (AUC) según protocolo local, Farmacia y microbiología; no se calcula AUC ni niveles objetivo en esta web.','Perfusión al menos 60 min o velocidad máxima 10 mg/min, lo que sea más largo. Dilución habitual mínima 100 mL/500 mg o 200 mL/1 g; restricciones hídricas requieren revisión.','Vigilar nefrotoxicidad, ototoxicidad e interacciones; no extrapolar dosis oral ni perfusión continua.']
  });
  const genta=base('genta-braun-240-iv','Gentamicina',['gentamicina'],'Gentamicina Braun','Solución para perfusión 3 mg/mL','240 mg/80 mL',iv,abs,ft('63854','2024-10'),null,{
    busqueda_dosis:['240 mg','3 mg/ml'],soloConsulta:'Aminoglucósido: ajustar por peso, función renal y concentraciones plasmáticas; no se aplica una tabla fija de intervalos.',
    habitual:'En función renal normal, adultos: 3–6 mg/kg/día en dosis única preferente o hasta dos dosis. La indicación, gravedad y contexto condicionan selección.',
    dosis_carga:'La ficha describe carga inicial normal antes de ajustar; los esquemas convencionales y de dosis única son distintos.',
    reglas:[r(null,null,false,false,'Deterioro renal','Reducir dosis o ampliar intervalo y monitorizar concentraciones. La ficha incluye esquemas orientativos convencionales con límites superpuestos, no trasladables a dosis única diaria.')],
    especiales:[{modalidad:'Hemodiálisis',texto:'La ficha describe suplemento de 1–1,7 mg/kg tras la sesión para restablecer niveles; individualizar con TDM.'},{modalidad:'Diálisis peritoneal',texto:'Eliminación parcial. No se fija pauta individual.'}],
    notas:['No recomienda dosis única diaria en insuficiencia renal grave, neutropenia, endocarditis bacteriana, ascitis, embarazo ni quemaduras extensas.','En obesidad, dosis inicial por peso ideal más 40 % del exceso de peso según ficha. Monitorizar función renal, audición y niveles; los objetivos dependen de la pauta. Revisar 4.3, que contraindica miastenia gravis y administración simultánea con productos neuro/nefrotóxicos o diuréticos potentes.','Perfusión durante 30–60 min; no es para inyección IV directa. Frasco comercializado de 80 mL; no se ofrece el de 100 mL ni 80 mg inyectables de otros productos.']
  });
  const amika=base('amika-normon-500-iv','Amikacina',['amikacina'],'Amikacina Normon','Solución inyectable y para perfusión','500 mg/2 mL',iv,abs,ft('57012','2023-06'),null,{
    busqueda_dosis:['500 mg','250 mg/ml'],soloConsulta:'Aminoglucósido: no calcular dosis o intervalo con CrCl aislado. Requiere peso apropiado, niveles y seguimiento renal.',
    habitual:'Adultos: 15 mg/kg/día repartidos en 7,5 mg/kg cada 12 h o 5 mg/kg cada 8 h; máximo 1,5 g/día en pacientes de gran masa corporal. Dosis única de 15 mg/kg/día solo según condiciones e indicaciones de 4.2.',
    dosis_carga:'Para el esquema convencional de intervalos fijos con insuficiencia renal, la ficha contempla una primera dosis de 7,5 mg/kg antes de reducir mantenimiento.',
    reglas:[r(0,50,true,false,'ClCr <50','No recomienda administrar toda la dosis diaria de una vez; ajustar dosis o intervalo según niveles y contexto.'),r(50,null,true,false,'ClCr ≥50','La ficha considera dosis única diaria solo en algunas indicaciones y condiciones; no automatizar.')],
    especiales:[{modalidad:'Diálisis',texto:'No se establece pauta fija IV en 4.2; individualizar según modalidad, función renal residual y niveles.'}],
    notas:['No utilizar fórmulas orientativas basadas exclusivamente en creatinina, aunque aparezcan en ficha, para sustituir TDM. Distinguir objetivos de pautas convencionales y dosis única.','Perfusión IV lenta 30–60 min tras dilución; no inyección IV directa. Revisar 6.6 y monitorización de función renal y audición.']
  });
  const metro=(id,dosis,alias)=>base(id,'Metronidazol',['metronidazol'],'Metronidazol Normon','Solución para perfusión 5 mg/mL',dosis,iv,'no_especificada',ft('62224','2025-10'),null,{
    busqueda_dosis:[alias,'5 mg/ml'],soloConsulta:'La ficha no proporciona cortes numéricos de CrCl; se muestra la recomendación general sin clasificar un rango.',
    habitual:'Infección anaerobia en adultos: 500 mg cada 8 h o, alternativamente, 1–1,5 g/día en dosis única según ficha. Amebiasis y profilaxis tienen pautas separadas.',
    reglas:[r(null,null,false,false,'Insuficiencia renal','Datos limitados; no indican necesidad de reducir la dosis. Considerar situación clínica.')],
    especiales:[{modalidad:'Hemodiálisis',texto:'Programar la dosis habitual después de la sesión en días de diálisis.'},{modalidad:'Diálisis peritoneal intermitente o ambulatoria continua',texto:'No requiere ajuste rutinario según ficha.'}],
    notas:['Hepatopatía grave requiere dosis inferiores; encefalopatía hepática: reducir dosis diaria a un tercio según 4.2. No es ajuste renal.','Perfusión de 100 mL durante al menos 20 min, habitualmente una hora. No extrapolar tiempo a bolsa de 300 mL sin verificar volumen y velocidad con Farmacia.','Vigilar neurotoxicidad y revisar interacciones; confirmar presentación compatible con dosis prescrita.']
  });
  const linez=base('linez-normon-600-iv','Linezolid',['linezolid'],'Linezolid Normon','Solución para perfusión 2 mg/mL','600 mg/300 mL',iv,abs,ft('80679','2026-05'),null,{
    busqueda_dosis:['600 mg','2 mg/ml'],
    habitual:'600 mg cada 12 h IV en indicaciones autorizadas para adultos según ficha; duración 10–14 días en la tabla, máximo 28 días.',
    reglas:[r(30,null,true,false,'≥30','No requiere ajuste renal según ficha.'),r(0,30,true,false,'<30','No requiere ajuste posológico según ficha, pero especial precaución: solo si beneficio supera riesgo por acumulación de metabolitos.')],
    especiales:[{modalidad:'Hemodiálisis',texto:'Administrar después de sesión; usar con especial precaución si beneficio supera riesgo.'},{modalidad:'Diálisis peritoneal / otras técnicas',texto:'Sin experiencia según ficha; no inferir ajuste.'}],
    notas:['Monitorizar hemograma semanal; especial atención a trombocitopenia en insuficiencia renal grave. Revisar interacciones serotoninérgicas e IMAO.','Perfusión IV de 30–120 min. No confundir ausencia de ajuste obligatorio en ficha con ausencia de riesgo; valorar TDM/protocolo de Farmacia cuando corresponda.']
  });
  const clinda=(id,registro,dosis,alias)=>base(id,'Clindamicina',['clindamicina'],'Clindamicina Normon','Solución inyectable (diluir para perfusión IV)',dosis,iv,'no_especificada',ft(registro,'2021-07'),null,{
    busqueda_dosis:[alias,'150 mg/ml'],soloConsulta:'La ficha exceptúa deterioro renal grave sin definir umbral ni pauta concreta; no se asigna una fila por CrCl.',
    habitual:'Infección moderadamente grave: 1,2–1,8 g/día repartidos en 3–4 dosis; grave: 2,4–2,7 g/día repartidos en 2–4 dosis, según ficha. Indicaciones especiales tienen pautas diferenciadas.',
    reglas:[r(null,null,false,false,'General','No requiere ajuste en general, salvo deterioro renal grave; la ficha no concreta ajuste en esa situación.')],
    especiales:[{modalidad:'Hemodiálisis / diálisis peritoneal',texto:'Según 4.9, no son eficaces para eliminar el medicamento; no se establece una pauta IV específica de diálisis.'}],
    notas:['Revisar deterioro hepático grave, también excepción al no ajuste. Monitorizar función renal cuando proceda y riesgo de colitis por C. difficile.','Diluir para perfusión: concentración ≤12 mg/mL; velocidad ≤30 mg/min; no bolo. No se recomienda más de 1.200 mg en una infusión de una hora (6.6).']
  });
  const soltrim=base('soltrim-160-800-iv','Trimetoprima / sulfametoxazol',['cotrimoxazol','trimetoprim sulfametoxazol','trimetoprima sulfametoxazol'],'Soltrim','Polvo y solución para solución inyectable','160/800 mg',iv,abs,ft('54920','2026-02'),null,{
    busqueda_dosis:['160 mg/800 mg','960 mg'],soloConsulta:'El apartado 4.3 contraindica la insuficiencia renal grave sin definir corte numérico; no se destaca ninguna pauta renal hasta aclarar su aplicación con Farmacia/AEMPS.',
    habitual:'Infección leve/moderada: 160 mg trimetoprima / 800 mg sulfametoxazol cada 12 h. En graves la ficha contempla 320/1600 mg cada 6–12 h; Pneumocystis y otras indicaciones con dosis por kg requieren apartado específico y revisión.',
    reglas:[r(30,null,false,false,'>30','Régimen habitual según indicación.'),r(15,30,true,true,'15–30','Mitad del régimen posológico habitual; no presupone si se reduce dosis o frecuencia.'),r(0,15,true,false,'<15','No se recomienda el uso según 4.2; 4.3 contraindica insuficiencia renal grave.','no_recomendado')],
    especiales:[{modalidad:'Diálisis',texto:'No se establece una pauta IV específica en 4.2; no inferirla.'}],
    notas:['El apartado 4.3 contraindica insuficiencia renal grave y hepática grave; no define numéricamente el primero. No deducir que todo el intervalo 15–30 es elegible. Orden de componentes: trimetoprima / sulfametoxazol. La dosis mg/kg de indicaciones especiales debe especificar el componente; no automatizar.','Vigilar potasio, sodio, función renal y hemograma; revisar fármacos hiperpotasemiantes e interacciones.','Reconstituir vial con ampolla y diluir según 6.6; perfusión 60–90 min, no IV directa. La vía parenteral se limita a cuando no es posible la oral o se precisan concentraciones altas rápidamente.']
  });
  const azit=base('azit-zitromax-500-iv','Azitromicina',['azitromicina'],'Zitromax','Polvo para concentrado para solución para perfusión','500 mg',iv,'gfr_absoluto',ft('64834','2026-05'),null,{
    soloConsulta:'La ficha emplea TFG en mL/min, no CrCl; no se realiza comparación automática con el aclaramiento calculado.',
    habitual:'Neumonía comunitaria en adultos: 500 mg IV cada 24 h inicialmente durante al menos 2 días; enfermedad inflamatoria pélvica con otros antibióticos adecuados: 500 mg IV cada 24 h inicialmente durante 1–2 días. La ficha incluye secuencia posterior y duración completa según indicación.',
    reglas:[r(10,null,true,false,'TFG ≥10','No requiere ajuste según ficha.'),r(0,10,true,false,'TFG <10','Precaución; la ficha no establece pauta reducida.')],
    especiales:[],notas:['TFG absoluta según unidad de la ficha; no sustituir por CrCl ni TFGe normalizada.','Perfusión exclusiva tras reconstitución/dilución: 1 mg/mL en 3 h o 2 mg/mL en 1 h; no bolo.','Revisar prolongación QT, riesgo de torsades, interacciones y hepatopatía grave.']
  });
  const dapto=(id,registro,dosis)=>base(id,'Daptomicina',['daptomicina'],'Daptomicina Cipla','Polvo para solución inyectable y para perfusión',dosis,iv,abs,ft(registro,'2020-10'),null,{
    habitual:'Adultos: 4 mg/kg cada 24 h para infección complicada de piel/partes blandas sin bacteriemia por S. aureus; 6 mg/kg cada 24 h para esta infección con bacteriemia por S. aureus o endocarditis derecha por S. aureus.',
    reglas:[r(80,null,true,false,'≥80','4 o 6 mg/kg cada 24 h según indicaciones de 4.2.'),r(30,80,true,false,'30–<80','4 o 6 mg/kg cada 24 h según indicación, solo si beneficio supera riesgo; monitorización estrecha.'),r(0,30,true,false,'<30','4 o 6 mg/kg cada 48 h según indicación, solo si beneficio supera riesgo. Datos de estudios/modelos farmacocinéticos, sin evaluación clínica controlada del ajuste.')],
    especiales:[{modalidad:'Hemodiálisis y diálisis peritoneal ambulatoria continua',texto:'La ficha contempla ajuste de intervalo de la tabla (basado en PK); administrar tras diálisis los días de sesión cuando sea posible; individualizar.'}],
    notas:['No indicada para neumonía. No extrapolar a dosis mayores de protocolos especiales.','Monitorizar CPK al inicio, al menos semanalmente, y más estrechamente en insuficiencia renal; revisar estatinas y síntomas musculares.','Usar perfusión IV al menos 30 min o inyección IV según 4.2 (datos clínicos limitados para 2 min). No administrar más de una vez al día; verificar preparación en 6.6.']
  });
  return Object.freeze([a500,a875,cefurox('cefurox-cinfa-250','72258','250 mg'),cefurox('cefurox-cinfa-500','72261','500 mg'),ceftria('ceftria-sala-1g','64951','1 g'),ceftria('ceftria-sala-2g','64950','2 g'),cipro,
    amox('amox-clamoxyl-500','50239','500 mg','Cápsulas duras','2024-12',true),
    amox('amox-clamoxyl-1g','59133','1 g','Comprimidos dispersables','2025-07',false),
    aiv1000,aiv2000,
    cefuroxPar('cefurox-normon-750-iv','62908','750 mg',iv,'Polvo y disolvente para solución inyectable'),
    cefuroxPar('cefurox-normon-1500-iv','62907','1500 mg',iv,'Polvo para solución inyectable y para perfusión'),
    cefuroxPar('cefurox-normon-750-im','62908','750 mg','im','Polvo y disolvente para solución inyectable'),
    ciproIv('cipro-normon-200-iv','200 mg/100 mL','200 mg'),
    ciproIv('cipro-normon-400-iv','400 mg/200 mL','400 mg'),
    pip,
    cefotax('cefotax-normon-1g-iv','57720','1 g','Polvo y disolvente para solución inyectable'),
    cefotax('cefotax-normon-2g-iv','65255','2 g','Polvo y disolvente para solución inyectable y para perfusión'),
    ceftaz('ceftaz-alfagem-1g-iv','90753','1 g'),ceftaz('ceftaz-alfagem-2g-iv','90754','2 g'),
    cefep('cefep-normon-1g-iv','78773','1 g'),cefep('cefep-normon-2g-iv','78772','2 g'),
    mero('mero-qilu-500-iv','88779','500 mg'),mero('mero-qilu-1g-iv','88778','1 g'),erta,
    levo,vanco('vanco-normon-500-iv','85652','500 mg'),vanco('vanco-normon-1000-iv','85651','1000 mg'),genta,amika,
    metro('metro-normon-500-iv','500 mg/100 mL','500 mg'),metro('metro-normon-1500-iv','1500 mg/300 mL','1500 mg'),
    linez,clinda('clinda-normon-300-iv','63667','300 mg/2 mL','300 mg'),clinda('clinda-normon-600-iv','63669','600 mg/4 mL','600 mg'),soltrim,azit,
    dapto('dapto-cipla-350-iv','85751','350 mg'),dapto('dapto-cipla-500-iv','85752','500 mg')]);
});
