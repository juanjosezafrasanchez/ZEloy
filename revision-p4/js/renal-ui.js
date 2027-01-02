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
 function updateSearch(){
  clearSelection();
  const result=E.search(ZEloyRenalCatalog,$('drug').value,'iv');
  const p=$('product');p.replaceChildren(node('option','Seleccionar presentación…'));p.firstChild.value='';
  result.forEach(d=>{const opt=node('option',title(d));opt.value=d.id;p.append(opt);});
  p.disabled=!result.length;
  $('searchStatus').textContent=$('drug').value.trim().length<3?'Escribe al menos tres caracteres.':
    result.length?result.length+' presentación(es) documentada(s). Selecciona la exacta.':
    'No hay coincidencia intravenosa documentada para ese medicamento y concentración. No se mostrará una alternativa.';
 }
 function render(){
  const product=$('product').value;
  clearSelection();
  selected=C.find(d=>d.id===product)||null;
  if(!selected)return;
  // No permite que una presentación de otra búsqueda se reinyecte en el selector.
  if(!E.search(ZEloyRenalCatalog,$('drug').value,'iv').some(d=>d.id===selected.id)){clearSelection();return;}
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
  else d.especiales.forEach(s=>out.append(node('p',s.modalidad+': '+s.text,'muted')));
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
 $('drug').addEventListener('input',updateSearch);$('product').addEventListener('change',render);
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
  ['age','sex','weight','creat','drug'].forEach(id=>$(id).value='');
  invalidate();$('formula').textContent='Introduce los datos para realizar el cálculo.';
  updateSearch();$('age').focus();
 });
})();
