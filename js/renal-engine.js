(function(root,factory){
  const value=factory();
  if(typeof module==='object'&&module.exports) module.exports=value;
  else root.ZEloyRenalEngine=value;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const numeric=(value)=>{
  if(typeof value==='number') return Number.isFinite(value)?value:null;
  if(typeof value!=='string') return null;
  const s=value.trim();
  if(!/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(s)) return null;
  const n=Number(s.replace(',','.'));
  return Number.isFinite(n)?n:null;
 };
 const calculate=({age,sex,weight,creat})=>{
  age=numeric(age);weight=numeric(weight);creat=numeric(creat);
  if(age===null||!Number.isInteger(age)||age<18||age>120) return {ok:false,error:'Edad: introduce un número entero entre 18 y 120 años.'};
  if(!['m','f'].includes(sex)) return {ok:false,error:'Selecciona el sexo que utiliza la fórmula clásica.'};
  if(weight===null||weight<1||weight>350) return {ok:false,error:'Peso seleccionado: introduce 1–350 kg.'};
  if(creat===null||creat<=0||creat>30) return {ok:false,error:'Creatinina: introduce un decimal en mg/dL, mayor de 0 y hasta 30.'};
  const value=(140-age)*weight/(72*creat)*(sex==='f'?0.85:1);
  if(!Number.isFinite(value)||value<=0) return {ok:false,error:'No se ha podido obtener un aclaramiento válido.'};
  return {ok:true,value,age,sex,weight,creat};
 };
 const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\//g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 // Búsqueda positiva por términos verificados y, si se especifica, concentración exacta.
 // No se ignoran tokens adicionales (por ejemplo IV, IM, 750 mg).
 const search=(catalog,query,via='all')=>{
  const q=normalize(query);
  if(q.length<3||q==='piperacilina'||q==='tazobactam') return [];
  const names=d=>[d.principio,d.marca,...d.aliases].map(normalize);
  const exactName=catalog.some(d=>names(d).includes(q));
  const qualified=/\d/.test(q)||/\b(iv|im|intravenosa|intramuscular|oral|vo)\b/.test(q);
  return catalog.filter(d=>{
   if(via!=='all'&&d.via!==via) return false;
   const aliases=names(d);
   const doses=[d.dosis,...(d.busqueda_dosis||[])].map(normalize);
   const routeNames=({iv:['iv','intravenosa'],im:['im','intramuscular'],oral:['oral','vo']})[d.via]||[];
   if(exactName) return aliases.includes(q);
   if(qualified) return aliases.some(a=>[
     ...doses.map(x=>a+' '+x),
     ...routeNames.flatMap(v=>[a+' '+v,...doses.flatMap(x=>[a+' '+x+' '+v,a+' '+v+' '+x])])
   ].includes(q));
   // Las sugerencias de nombre no muestran dosis hasta elegir una presentación explícita.
   return aliases.some(a=>a.startsWith(q));
  });
 };
 const inRule=(v,r)=>
  (r.min===null||(r.minInc?v>=r.min:v>r.min))&&
  (r.max===null||(r.maxInc?v<=r.max:v<r.max));
 const referenceRange=(record,context)=>{
  if(!record||record.revision.estado!=='en_revision'&&record.revision.estado!=='validado') return {status:'blocked',message:'Registro no disponible.'};
  if(record.soloConsulta) return {status:'blocked',message:record.soloConsulta};
  if(context.renalState!=='stable') return {status:'blocked',message:'No seleccionar un rango automáticamente sin función renal estable y ausencia de diálisis/terapia sustitutiva.'};
  if(!context.calculation?.ok) return {status:'blocked',message:'Completa y calcula los datos del adulto antes de comparar un rango.'};
  if(record.pesoMin!==null){
   const real=numeric(context.actualWeight);
   if(real===null||(record.pesoMinExclusivo?real<=record.pesoMin:real<record.pesoMin)||real>350) return {status:'blocked',message:'Para este registro confirma un peso real '+(record.pesoMinExclusivo?'superior a ':'de al menos ')+record.pesoMin+' kg (distinto del peso elegido para la fórmula).'};
  }
  if(record.condicion==='funcion_hepatica_conservada'&&context.hepatic!=='preserved') return {status:'blocked',message:'La comparación requiere confirmar función hepática conservada.'};
  if(context.metric!==record.metrica) return {status:'blocked',message:'La métrica seleccionada no coincide con la documentada por CIMA; no se realiza ninguna conversión automática.'};
  const value=context.metric==='crcl_absoluto'?context.calculation.value:
    context.metric==='crcl_normalizado'?numeric(context.normalized):
    context.metric==='gfr_absoluto'?numeric(context.gfr):null;
  if(value===null||!Number.isFinite(value)||value<0) return {status:'blocked',message:'Introduce el valor documentado de la métrica exacta en las unidades solicitadas.'};
  const matches=record.reglas.filter(r=>inRule(value,r));
  if(matches.length!==1) return {status:'blocked',message:'No existe una regla inequívoca para este valor exacto según la ficha. Revisión necesaria; no se redondea para clasificar.'};
  return {status:'documentary',label:matches[0].label,index:record.reglas.indexOf(matches[0]),value};
 };
 return Object.freeze({numeric,calculate,normalize,search,inRule,referenceRange});
});
