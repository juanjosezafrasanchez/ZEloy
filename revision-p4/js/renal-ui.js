(function(){
 'use strict';
 const C=Object.freeze(ZEloyRenalCatalog.filter(d=>d.via==='iv')),E=ZEloyRenalEngine,$=id=>document.getElementById(id);
 let calculation=null,selected=null;
 const metricLabel=m=>({crcl_absoluto:'CrCl absoluto (mL/min)',crcl_normalizado:'CrCl normalizado (mL/min/1,73 m²)',gfr_absoluto:'Filtrado glomerular absoluto (FGR/GFR, mL/min)'}[m]||'Métrica no documentada');
 const routeLabel=v=>({oral:'Oral',iv:'Intravenosa',im:'Intramuscular'}[v]);
 const title=d=>d.marca+' · '+d.dosis+' · '+d.forma+' · '+routeLabel(d.via);
 const node=(tag,text,cls)=>{let n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 function resetComparison(){
  $('comparison').textContent='Sin comparación. Los cambios invalidan cualquier coincidencia anterior.';
  $('drugResult').querySelectorAll('tr.match').forEach(x=>{x.classList.remove('match');x.removeAttribute('aria-current');});
 }
 function clearPatientContext(){
  ['renalState','metric','hepatic','actualWeight','normalized'].forEach(id=>$(id).value='');
  $('normalizedGroup').hidden=true;
 }
 function invalidate(){
  calculation=null;$('value').textContent='— mL/min';$('formula').textContent='Datos modificados. Vuelve a calcular el aclaramiento.';$('status').textContent='';
  clearPatientContext();resetComparison();
 }
 ['age','sex','weight','creat'].forEach(id=>{$(id).addEventListener('input',invalidate);$(id).addEventListener('change',invalidate);});
 $('calc').addEventListener('click',()=>{
  invalidate();
  const result=E.calculate(Object.fromEntries(['age','sex','weight','creat'].map(id=>[id,$(id).value])));
  if(!result.ok){$('status').textContent=result.error;$('formula').textContent='No se ha realizado el cálculo.';return;}
  calculation=result;
  $('value').textContent='≈ '+result.value.toLocaleString('es-ES',{maximumFractionDigits:2})+' mL/min';
  $('formula').textContent='Cockcroft–Gault. La clasificación documental utiliza el valor sin redondear.';
 });
 function clearSelection(){
  selected=null;
  $('drugResult').className='empty';$('drugResult').textContent='Selecciona una presentación para consultar la ficha.';
  $('context').hidden=true;
  clearPatientContext();$('hepaticGroup').hidden=true;$('weightGroup').hidden=true;
  resetComparison();
 }
 const sortedUnique=values=>[...new Set(values)].sort((a,b)=>a.localeCompare(b,'es',{sensitivity:'base'}));
 const principles=sortedUnique(C.map(d=>d.principio)), brands=sortedUnique(C.map(d=>d.marca));
 function fillSelector(id,values,label){
  const el=$(id),previous=el.value;
  el.replaceChildren(node('option',label));el.firstChild.value='';
  values.forEach(v=>{const opt=node('option',v);opt.value=v;el.append(opt);});
  el.value=values.includes(previous)?previous:'';
 }
 function setFilters(source){
  // Ambas listas completas son puntos de entrada independientes.
  // Al elegir una, se borra la búsqueda y se sincroniza la otra si es inequívoca.
  if(source==='principle'||source==='brand'){
   $('drug').value='';
   const other=source==='principle'?'brand':'principle';
   const key=source==='principle'?'principio':'marca', otherKey=other==='brand'?'marca':'principio';
   const value=$(source).value;
   const matches=value?sortedUnique(C.filter(d=>d[key]===value).map(d=>d[otherKey])):[];
   $(other).value=matches.length===1?matches[0]:'';
  }else if(source==='drug'){
   $('principle').value='';$('brand').value='';
  }
 }
 function matchingProducts(){
  const q=$('drug').value.trim(),principle=$('principle').value,brand=$('brand').value;
  if(q)return E.search(ZEloyRenalCatalog,q,'iv');
  if(!principle&&!brand)return [];
  return C.filter(d=>(!principle||d.principio===principle)&&(!brand||d.marca===brand));
 }
 function updateSearch(source){
  setFilters(source);
  clearSelection();
  const result=matchingProducts();
  const p=$('product');p.replaceChildren(node('option','Seleccionar presentación…'));p.firstChild.value='';p.value='';
  result.forEach(d=>{const opt=node('option',title(d));opt.value=d.id;p.append(opt);});
  p.disabled=!result.length;
  const q=$('drug').value.trim(),hasFilter=!!($('principle').value||$('brand').value);
  $('searchStatus').textContent=result.length?result.length+' presentación(es) documentada(s). Selecciona la exacta.':
    q.length>=3||hasFilter?'No hay coincidencia intravenosa documentada. No se mostrará una alternativa.':
    q?'Escribe al menos tres caracteres.':
    principles.length+' principios activos o asociaciones · '+brands.length+' nombres comerciales · '+C.length+' presentaciones IV documentadas.';
 }
 fillSelector('principle',principles,'Todos los principios activos');
 fillSelector('brand',brands,'Todas las marcas');
 function render(){
  const product=$('product').value;
  clearSelection();
  selected=C.find(d=>d.id===product)||null;
  if(!selected)return;
  // No permite que una presentación de otra búsqueda se reinyecte en el selector.
  if(!matchingProducts().some(d=>d.id===selected.id)){clearSelection();return;}
  const d=selected, out=$('drugResult');
  out.className='';out.replaceChildren(node('h3',title(d)),node('p','Contraste documental realizado · Validación clínica independiente pendiente','notice'));
  out.append(node('p','Métrica: '+metricLabel(d.metrica),'smalltitle'),node('p','Ámbito: adultos'+(d.pesoMin?' con peso real '+(d.pesoMinExclusivo?'>':'≥')+d.pesoMin+' kg':'')+'.','muted'));
  if(d.soloConsulta)out.append(node('p',d.soloConsulta,'notice'));
  out.append(node('h3','Posología habitual (referencia)'),node('p',d.habitual,'muted'));
  const wrap=node('div',undefined,'tablewrap'),table=node('table'),caption=node('caption','Tabla renal de referencia · '+metricLabel(d.metrica));
  const head=node('thead'),hr=node('tr');['Rango / condición','Resumen de la ficha'].forEach(s=>{const th=node('th',s);th.scope='col';hr.append(th);});head.append(hr);table.append(caption,head);
  const body=node('tbody');
  d.reglas.forEach((rule,i)=>{const tr=node('tr');tr.dataset.rule=String(i);const th=node('th',rule.label);th.scope='row';tr.append(th,node('td',rule.text));body.append(tr);});table.append(body);wrap.append(table);out.append(wrap);
  out.append(node('h3','Situaciones especiales'));
  if(!d.especiales.length)out.append(node('p','No se ha documentado una pauta de diálisis para este registro; no inferirla.','muted'));
  else d.especiales.forEach(s=>out.append(node('p',s.modalidad+': '+s.texto,'muted')));
  out.append(node('h3','Limitaciones y precauciones'));
  const ul=node('ul',undefined,'muted');d.notas.forEach(s=>ul.append(node('li',s)));out.append(ul,node('p',d.dosis_carga,'muted'));
  const link=node('a','Ficha técnica oficial CIMA/AEMPS');link.href=d.fuente.url;link.target='_blank';link.rel='noopener noreferrer';
  const p=node('p',undefined,'muted');p.append(link,document.createTextNode(' · Registro '+d.fuente.registro+' · Revisión del texto: '+(d.fuente.fecha_revision||'no indicada en ficha')+' · Consulta: '+d.revision.fecha_consulta+' · Sección '+d.fuente.seccion+'.'));
  if(d.fuente.detalle_url){
   const detail=node('a',' Registro y presentaciones autorizadas');detail.href=d.fuente.detalle_url;detail.target='_blank';detail.rel='noopener noreferrer';
   p.append(document.createTextNode(' · '),detail);
  }
  out.append(p);
  if(d.fuente.secundaria){
   const secondary=d.fuente.secundaria,link2=node('a','Cotejo secundario en Vademécum');
   link2.href=secondary.url;link2.target='_blank';link2.rel='noopener noreferrer';
   const p2=node('p',undefined,'muted');
   p2.append(link2,document.createTextNode(' · '+secondary.detalle+' Consulta: '+secondary.fecha_consulta+'. No sustituye a CIMA ni a una revisión clínica independiente.'));
   out.append(p2);
  }
  $('context').hidden=!!d.soloConsulta;$('weightGroup').hidden=d.pesoMin===null;$('hepaticGroup').hidden=!d.condicion;
 }
 $('drug').addEventListener('input',()=>updateSearch('drug'));
 ['principle','brand'].forEach(id=>$(id).addEventListener('change',()=>updateSearch(id)));$('product').addEventListener('change',render);
 ['renalState','actualWeight','hepatic','normalized'].forEach(id=>{
  ['input','change'].forEach(event=>$(id).addEventListener(event,resetComparison));
 });
 $('metric').addEventListener('change',()=>{
  $('normalized').value='';
  $('normalizedGroup').hidden=$('metric').value!=='crcl_normalizado';
  resetComparison();
 });
 $('compare').addEventListener('click',()=>{
  resetComparison();
  const context={calculation,renalState:$('renalState').value,actualWeight:$('actualWeight').value,hepatic:$('hepatic').value,metric:$('metric').value,normalized:$('normalized').value};
  const r=E.referenceRange(selected,context);
  if(r.status!=='documentary'){$('comparison').textContent=r.message;return;}
  $('comparison').textContent='Rango documental coincidente: '+r.label+'. No constituye una recomendación de dosis; validación clínica pendiente.';
  const row=$('drugResult').querySelector('tr[data-rule="'+r.index+'"]');
  if(row){row.classList.add('match');row.setAttribute('aria-current','true');}
 });
 $('reset').addEventListener('click',()=>{
  ['age','sex','weight','creat','drug','principle','brand'].forEach(id=>$(id).value='');
  invalidate();$('formula').textContent='Introduce los datos para realizar el cálculo.';
  updateSearch();$('age').focus();
 });
 updateSearch();
})();
