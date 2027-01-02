const test=require('node:test'),a=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const C=require('../js/renal-catalog'),E=require('../js/renal-engine');
const get=id=>C.find(d=>d.id===id);
const input={age:'72',sex:'m',weight:'70',creat:'1,4'};
const ctx=(value,metric='crcl_absoluto',over={})=>({renalState:'stable',calculation:{ok:true,value},actualWeight:'70',hepatic:'preserved',metric,normalized:String(value),gfr:String(value),...over});
const range=(id,val,metric='crcl_absoluto',over={})=>E.referenceRange(get(id),ctx(val,metric,over));
const hits=(q,v='all')=>E.search(C,q,v).map(x=>x.id);
test('Cockcroft–Gault: valores conocidos y factor 0,85',()=>{
 a.equal(E.calculate(input).value.toFixed(1),'47.2');
 a.equal(E.calculate({...input,sex:'f'}).value.toFixed(1),'40.1');
 a.equal(E.calculate({...input,creat:'4'}).value.toFixed(1),'16.5');
 a.equal(E.calculate({...input,creat:'1.4'}).value,E.calculate(input).value);
});
for(const [field,bad] of Object.entries({age:['','72.5','17','121','1e2'],sex:['','x'],weight:['','0','0.9','351','Infinity'],creat:['','0','31','0x2','1e0','1,2.3','-1','NaN']}))
 for(const value of bad)test('rechaza '+field+'='+value,()=>a.equal(E.calculate({...input,[field]:value}).ok,false));
test('buscador: no devuelve formulaciones o vías incompatibles',()=>{
 for(const [q,v] of [['Augmentine 875/125','oral'],['ciprofloxacino 400 mg oral','all'],['ceftriaxona IM','iv'],['amoxicilina','iv'],['cefuroxima 750 mg','oral'],['amoxicilina/clavulánico 875/125 mg IV','all'],['ciprofloxacino 500 mg','iv'],['ceftriaxona','im'],['ciprofloxacino 250 mg','oral'],['cefuroxima 250 mg IM','all'],['piperacilina','all'],['piperacilina tazobactam 2 g','iv'],['amoxicilina 500/125 mg','oral']])
  a.deepEqual(hits(q,v),[],q);
});
test('búsqueda de concentración positiva e identificación independiente',()=>{
 a.deepEqual(hits('amoxicilina/clavulánico 875/125 mg','oral'),['amc-sandoz-875-125']);
 a.deepEqual(hits('cefuroxima 250 mg','oral'),['cefurox-cinfa-250']);
 a.deepEqual(hits('cefuroxima 500 mg','oral'),['cefurox-cinfa-500']);
 a.deepEqual(hits('ceftriaxona 2 g iv'),['ceftria-sala-2g']);
 a.deepEqual(hits('ciprofloxacino 500 mg oral'),['cipro-sun-500']);
 a.deepEqual(hits('cefuroxima','oral'),['cefurox-cinfa-250','cefurox-cinfa-500']);
 a.deepEqual(hits('cefuroxima 750 mg'),['cefurox-normon-750-iv','cefurox-normon-750-im']);
 a.deepEqual(hits('cefuroxima 750 mg IV'),['cefurox-normon-750-iv']);
 a.deepEqual(hits('cefuroxima 750 mg IM'),['cefurox-normon-750-im']);
 a.deepEqual(hits('cefuroxima 1,5 g IV'),['cefurox-normon-1500-iv']);
 a.deepEqual(hits('ciprofloxacino 400 mg IV'),['cipro-normon-400-iv']);
 a.deepEqual(hits('ciprofloxacino 200 mg IV'),['cipro-normon-200-iv']);
 a.deepEqual(hits('ciprofloxacino 2 mg/ml','iv'),['cipro-normon-200-iv','cipro-normon-400-iv']);
 a.deepEqual(hits('amoxicilina'),['amox-clamoxyl-500','amox-clamoxyl-1g']);
 a.deepEqual(hits('amoxicilina 500 mg'),['amox-clamoxyl-500']);
 a.deepEqual(hits('amoxicilina 1000 mg'),['amox-clamoxyl-1g']);
 a.deepEqual(hits('amoxicilina clavulanico 1000/200 mg IV'),['amc-sala-1000-200-iv']);
 a.deepEqual(hits('amoxicilina clavulanico 2000/200 mg IV'),['amc-sala-2000-200-iv']);
 a.deepEqual(hits('piperacilina tazobactam 4,5 g','iv'),['pip-tazo-kabi-4-05-iv']);
});
for(const [id,metric,cases] of [
 ['amc-sandoz-500-125','crcl_absoluto',[[0,2],[9.999,2],[10,1],[30,1],[30.001,0]]],
 ['amc-sandoz-875-125','crcl_absoluto',[[0,1],[29.999,1],[30,null],[30.001,0]]],
 ['cefurox-cinfa-250','crcl_normalizado',[[0,2],[9.999,2],[10,1],[29,1],[29.001,null],[29.999,null],[30,0]]],
 ['cefurox-cinfa-500','crcl_normalizado',[[10,1],[29.5,null],[30,0]]],
 ['ceftria-sala-1g','crcl_absoluto',[[9.999,1],[10,0],[10.001,0]]],
 ['ceftria-sala-2g','crcl_absoluto',[[9.999,1],[10,0]]],
 ['cipro-sun-500','crcl_normalizado',[[29.999,2],[30,1],[60,1],[60.001,0]]],
 ['amox-clamoxyl-500','gfr_absoluto',[[0,2],[9.999,2],[10,1],[30,1],[30.001,0]]],
 ['amox-clamoxyl-1g','gfr_absoluto',[[9.999,2],[10,1],[30,1],[30.001,0]]],
 ['amc-sala-1000-200-iv','crcl_absoluto',[[0,2],[9.999,2],[10,1],[30,1],[30.001,0]]],
 ['amc-sala-2000-200-iv','crcl_absoluto',[[0,1],[29.999,1],[30,null],[30.001,0]]],
 ['cefurox-normon-750-iv','crcl_normalizado',[[0,2],[9.999,2],[10,1],[20,1],[20.001,0]]],
 ['cefurox-normon-750-im','crcl_normalizado',[[9.999,2],[10,1],[20,1],[20.001,0]]],
 ['cefurox-normon-1500-iv','crcl_normalizado',[[9.999,2],[10,1],[20,1],[20.001,0]]],
 ['cipro-normon-200-iv','crcl_normalizado',[[29.999,2],[30,1],[60,1],[60.001,0]]],
 ['cipro-normon-400-iv','crcl_normalizado',[[29.999,2],[30,1],[60,1],[60.001,0]]],
 ['pip-tazo-kabi-4-05-iv','crcl_absoluto',[[0,2],[19.999,2],[20,1],[40,1],[40.001,0]]]
]) for(const [v,i] of cases)test(id+' límite '+v,()=>{
 const x=range(id,v,metric);
 if(i===null)a.equal(x.status,'blocked');else {a.equal(x.status,'documentary');a.equal(x.index,i);}
 a.equal(x.text,undefined); // nunca emite una pauta
});
test('no mezcla CrCl absoluto, normalizado y TFGe',()=>{
 a.equal(range('cefurox-cinfa-500',30).status,'blocked');
 a.equal(range('amc-sandoz-500-125',30,'crcl_normalizado').status,'blocked');
 a.equal(range('cipro-sun-500',30,'egfr').status,'blocked');
 a.equal(range('cipro-sun-500',30,'crcl_normalizado',{normalized:''}).status,'blocked');
 a.equal(range('cipro-sun-500',30,'crcl_normalizado',{normalized:'0x20'}).status,'blocked');
});
test('FGR absoluto independiente: no usa CrCl ni TFGe; sólo dato FGR explícito',()=>{
 for(const metric of ['crcl_absoluto','crcl_normalizado','egfr'])a.equal(range('amox-clamoxyl-500',30,metric).status,'blocked');
 a.equal(range('amox-clamoxyl-500',30,'gfr_absoluto',{gfr:'',normalized:'30'}).status,'blocked');
 a.equal(range('amox-clamoxyl-500',90,'gfr_absoluto',{gfr:'20',normalized:'90'}).index,1);
 a.equal(range('cipro-normon-400-iv',30,'gfr_absoluto').status,'blocked');
});
test('restricción de indicación, dosis inicial y máximos no equivalen a dosis recomendada',()=>{
 a.equal(get('amc-sala-2000-200-iv').reglas[1].action,'restriccion_indicacion');
 a.match(get('amc-sala-1000-200-iv').dosis_carga,/1000\/200/);
 a.equal(get('pip-tazo-kabi-4-05-iv').reglas[1].action,'limite_maximo');
 a.match(get('amox-clamoxyl-1g').notas.join(' '),/no asegura dos dosis iguales/);
 a.match(get('cipro-normon-400-iv').notas.join(' '),/60 min para 400 mg/);
});
test('bloquea estados renales no elegibles, peso no confirmado y disfunción hepática',()=>{
 for(const renalState of ['','aki','hd','pd','crrt','other'])a.equal(range('amc-sandoz-500-125',25,'crcl_absoluto',{renalState}).status,'blocked');
 for(const actualWeight of ['','39.9'])a.equal(range('amc-sandoz-500-125',25,'crcl_absoluto',{actualWeight}).status,'blocked');
 a.equal(range('ceftria-sala-1g',25,'crcl_absoluto',{actualWeight:49.9}).status,'blocked');
 for(const hepatic of ['','altered'])a.equal(range('ceftria-sala-1g',25,'crcl_absoluto',{hepatic}).status,'blocked');
 a.equal(range('amc-sandoz-500-125',25,'crcl_absoluto',{calculation:null}).status,'blocked');
});
test('registros trazables, límites estructurados y estados de revisión',()=>{
 a.equal(C.length,40);a.equal(new Set(C.map(d=>d.id)).size,40);
 for(const d of C){
  a.equal(d.revision.estado,'en_revision');a.equal(d.revision.fecha_validacion,null);
  a.match(d.fuente.url,/^https:\/\/cima\.aemps\.es\//);
  if(d.id.startsWith("cefep-normon")) a.equal(d.fuente.fecha_revision,null); else a.match(d.fuente.fecha_revision,/^\d{4}-\d{2}$/);
  a.ok(d.forma&&d.dosis&&d.via&&d.habitual);
  for(const v of [0,5,9.999,10,29,29.5,30,30.0001,60,61,100,200])
   a.ok(d.reglas.filter(r=>E.inRule(v,r)).length<=1);
 }
});
test('tres pestañas integradas, scripts locales accesibles',()=>{
 const root=path.resolve(__dirname,'..'),index=fs.readFileSync(path.join(root,'index.html'),'utf8'),renal=fs.readFileSync(path.join(root,'renal.html'),'utf8');
 for(const file of ['acortar.html','renal.html','escalas.html']){a.ok(index.includes('src="'+file+'"'));a.ok(fs.existsSync(path.join(root,file)));}
 for(const file of ['js/renal-catalog.js','js/renal-engine.js','js/renal-ui.js']){a.ok(renal.includes('src="'+file+'"'));a.ok(fs.existsSync(path.join(root,file)));}
});

test('cotejo secundario Vademécum no cambia validación ni fuente primaria',()=>{
 for(const id of ['amox-clamoxyl-500','amc-sala-2000-200-iv','cefurox-normon-1500-iv']){
 const d=get(id);a.match(d.fuente.secundaria.url,/^https:\/\/www\.vademecum\.es\//);
 a.equal(d.fuente.organismo,'AEMPS / CIMA');a.equal(d.revision.estado,'en_revision');
 }
 a.deepEqual(hits('cefuroxima 1500 mg IM'),[]);
});

test('la selección IV ofrece treinta y dos registros; conserva los ocho no IV fuera de la interfaz',()=>{
 const iv=C.filter(d=>d.via==='iv');a.equal(iv.length,32);a.equal(C.length-iv.length,8);
 for(const q of ['cefuroxima 750 mg IM','amoxicilina','amoxicilina 500 mg','ciprofloxacino 500 mg oral']) a.equal(hits(q,'iv').length,0);
 a.equal(hits('cefuroxima','iv').length,2);
});

for(const [id,metric,cases] of [
 ...['cefotax-normon-1g-iv','cefotax-normon-2g-iv'].map(id=>[id,'crcl_absoluto',[[0,1],[9.999,1],[10,0],[10.001,0]]]),
 ...['ceftaz-alfagem-1g-iv','ceftaz-alfagem-2g-iv'].map(id=>[id,'crcl_absoluto',[[0,4],[4.999,4],[5,null],[5.5,null],[6,3],[15,3],[15.5,null],[16,2],[30,2],[30.5,null],[31,1],[50,1],[50.001,0]]]),
 ...['cefep-normon-1g-iv','cefep-normon-2g-iv'].map(id=>[id,'crcl_absoluto',[[0,3],[10,3],[10.5,null],[11,2],[29,2],[29.5,null],[30,1],[50,1],[50.01,0]]]),
 ...['mero-qilu-500-iv','mero-qilu-1g-iv'].map(id=>[id,'crcl_absoluto',[[0,3],[9.999,3],[10,2],[25,2],[25.5,null],[26,1],[50,1],[50.5,null],[51,0]]]),
 ['erta-cipla-1g-iv','crcl_normalizado',[[0,1],[29.999,1],[30,1],[30.001,0]]]
]) for(const [v,i] of cases)test('P3 '+id+' límite '+v,()=>{
 const x=range(id,v,metric);if(i===null)a.equal(x.status,'blocked');else{a.equal(x.status,'documentary');a.equal(x.index,i);}a.equal(x.text,undefined);
});
test('P3 búsquedas exactas: ninguna sustitución entre fabricantes o concentraciones',()=>{
 a.deepEqual(hits('cefotaxima 2000 mg IV'),['cefotax-normon-2g-iv']);
 a.deepEqual(hits('alfagem 1 g'),['ceftaz-alfagem-1g-iv']);
 a.deepEqual(hits('cefepima 2 g'),['cefep-normon-2g-iv']);
 a.deepEqual(hits('meropenem 500 mg'),['mero-qilu-500-iv']);
 a.deepEqual(hits('ertapenem 1000 mg'),['erta-cipla-1g-iv']);
 for(const q of ['meropenem kabi','cefepima sala','meropenem kalceks','meropenem 2 g','cefotaxima 1 g IM'])a.deepEqual(hits(q,'iv'),[],q);
});
test('P3 condiciones: peso estrictamente >40 para cefepima, ≥40 para ceftazidima; ertapenem normalizado',()=>{
 a.equal(range('cefep-normon-2g-iv',10,'crcl_absoluto',{actualWeight:40}).status,'blocked');
 a.equal(range('cefep-normon-2g-iv',10,'crcl_absoluto',{actualWeight:40.01}).status,'documentary');
 a.equal(range('ceftaz-alfagem-2g-iv',10,'crcl_absoluto',{actualWeight:40}).status,'documentary');
 a.equal(range('erta-cipla-1g-iv',30,'crcl_absoluto').status,'blocked');
 a.equal(get('erta-cipla-1g-iv').reglas[1].action,'no_recomendado');
 a.match(get('mero-qilu-1g-iv').reglas[3].text,/24 h/);
 a.match(get('cefep-normon-2g-iv').reglas[3].text,/2 g\/8 h → 1 g\/24 h/);
});

for(const [id,metric,cases] of [
 ['levo-normon-500-iv','crcl_absoluto',[[0,3],[9.999,3],[10,2],[19,2],[19.1,null],[19.999,null],[20,1],[50,1],[50.001,0]]],
 ['linez-normon-600-iv','crcl_absoluto',[[0,1],[29.999,1],[30,0],[30.001,0]]]
]) for(const [v,i] of cases)test('P4 '+id+' límite '+v,()=>{
 const x=range(id,v,metric);if(i===null)a.equal(x.status,'blocked');else{a.equal(x.status,'documentary');a.equal(x.index,i);}a.equal(x.text,undefined);
});
test('P4 consulta sin comparación de TDM y reglas sin umbral',()=>{
 for(const id of ['vanco-normon-500-iv','vanco-normon-1000-iv','genta-braun-240-iv','amika-normon-500-iv','metro-normon-500-iv','metro-normon-1500-iv','clinda-normon-300-iv','clinda-normon-600-iv','soltrim-160-800-iv']){
  const d=get(id);a.ok(d.soloConsulta);for(const v of [10,30,50,100])a.equal(range(id,v).status,'blocked');
 }
 a.match(get('soltrim-160-800-iv').soloConsulta,/contraindica/);
});
test('P4 búsquedas exactas y contenido de envase',()=>{
 a.deepEqual(hits('levofloxacino 500 mg IV'),['levo-normon-500-iv']);
 a.deepEqual(hits('vancomicina 1 g'),['vanco-normon-1000-iv']);
 a.deepEqual(hits('gentamicina 240 mg'),['genta-braun-240-iv']);
 a.deepEqual(hits('amikacina 500 mg'),['amika-normon-500-iv']);
 a.deepEqual(hits('metronidazol 5 mg/ml'),['metro-normon-500-iv','metro-normon-1500-iv']);
 a.deepEqual(hits('linezolid 600 mg'),['linez-normon-600-iv']);
 a.deepEqual(hits('clindamicina 600 mg'),['clinda-normon-600-iv']);
 a.deepEqual(hits('cotrimoxazol'),['soltrim-160-800-iv']);
 for(const q of ['levofloxacino 250 mg','gentamicina 80 mg','gentamicina 300 mg','vancomicina 1 g oral','soltrim IM'])a.deepEqual(hits(q,'iv'),[],q);
});

for(const id of ['dapto-cipla-350-iv','dapto-cipla-500-iv'])for(const [v,i] of [[0,2],[29.999,2],[30,1],[79.999,1],[80,0]])test('P4 '+id+' límite '+v,()=>{const x=range(id,v);a.equal(x.status,'documentary');a.equal(x.index,i);a.equal(x.text,undefined);});
test('P4 azitromicina sin equivalencia TFG/CrCl y levofloxacino según columnas',()=>{
 a.equal(range('azit-zitromax-500-iv',20).status,'blocked');
 a.equal(range('azit-zitromax-500-iv',20,'gfr_absoluto').status,'blocked');
 a.deepEqual(hits('azitromicina 500 mg'),['azit-zitromax-500-iv']);
 a.deepEqual(hits('daptomicina 350 mg'),['dapto-cipla-350-iv']);
 const l=get('levo-normon-500-iv');a.match(l.reglas[2].text,/125 mg\/48 h.*125 mg\/24 h.*125 mg\/12 h/);a.match(l.reglas[3].text,/125 mg\/48 h.*125 mg\/24 h.*125 mg\/24 h/);
});
