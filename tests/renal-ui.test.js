// Prueba de integración de manejadores JS con un DOM simulado; no sustituye navegador real.
const test=require('node:test'),a=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const C=require('../js/renal-catalog'),E=require('../js/renal-engine');
const root=path.resolve(__dirname,'..');
function boot(){
 class Element{
  constructor(tag='div'){this.tag=tag;this.children=[];this.value='';this.textContent='';this.className='';this.dataset={};this.events={};this.hidden=false;this.disabled=false;this.attrs={};
   this.classList={add:x=>{this.className=(this.className+' '+x).trim()},remove:x=>{this.className=this.className.split(' ').filter(z=>z!==x).join(' ')}};
  }
  get firstChild(){return this.children[0]}
  append(...x){this.children.push(...x);}
  replaceChildren(...x){this.children=x;this.textContent='';}
  addEventListener(ev,fn){(this.events[ev]||=[]).push(fn);}
  dispatch(ev){(this.events[ev]||[]).forEach(f=>f());}
  focus(){}
  setAttribute(k,v){this.attrs[k]=v;}
  removeAttribute(k){delete this.attrs[k];}
  querySelectorAll(q){
   const arr=[];const recurse=el=>{for(const ch of el.children||[]){if(ch.tag==='tr'&&(q==='tr.match'?ch.className.split(' ').includes('match'):q===`tr[data-rule="${ch.dataset.rule}"]`))arr.push(ch);recurse(ch);}};
   recurse(this);return arr;
  }
  querySelector(q){return this.querySelectorAll(q)[0]||null;}
 }
 const html=fs.readFileSync(path.join(root,'renal.html'),'utf8'),ids={};
 for(const m of html.matchAll(/<(\w+)\b[^>]*\bid="([^"]+)"[^>]*>/g)){ids[m[2]]=new Element(m[1]);ids[m[2]].hidden=/\shidden\b/.test(m[0]);}
 ids.product.disabled=true;
 const doc={getElementById:id=>{if(!ids[id])throw Error('Missing id: '+id);return ids[id]},createElement:tag=>new Element(tag),createTextNode:text=>({textContent:text})};
 vm.runInNewContext(fs.readFileSync(path.join(root,'js/renal-ui.js'),'utf8'),{document:doc,ZEloyRenalCatalog:C,ZEloyRenalEngine:E});
 const set=(id,value,event='input')=>{ids[id].value=value;ids[id].dispatch(event);};
 const click=id=>ids[id].dispatch('click');
 return {ids,set,click};
}
test('interfaz: cálculo y cambios invalidan resultado en lugar de conservar 47,2',()=>{
 const {ids,set,click}=boot();
 set('age','72');set('sex','m','change');set('weight','70');set('creat','1,4');click('calc');
 a.match(ids.value.textContent,/47,22/);
 set('creat','4');a.equal(ids.value.textContent,'— mL/min');click('calc');a.match(ids.value.textContent,/16,53/);
 set('creat','0');click('calc');a.match(ids.status.textContent,/Creatinina/);a.equal(ids.value.textContent,'— mL/min');
 set('creat','0x2');click('calc');a.match(ids.status.textContent,/Creatinina/);
});
test('interfaz: vía fija IV, no permite seleccionar registros oral/IM, ni sustituir concentración',()=>{
 const {ids,set}=boot();
 a.equal(ids.route,undefined);
 for(const q of ['cefuroxima 250 mg','cefuroxima 750 mg IM','ceftriaxona IM','amoxicilina','ciprofloxacino 500 mg oral']){
  set('drug',q);a.equal(ids.product.disabled,true,q);a.equal(ids.context.hidden,true);
 }
 set('drug','cefuroxima 750 mg');a.equal(ids.product.children.length,2);a.equal(ids.context.hidden,true);
 set('product','cefurox-normon-750-im','change');a.equal(ids.context.hidden,true);
 set('product','cefurox-normon-750-iv','change');a.equal(ids.context.hidden,false);a.match(ids.drugResult.children[0].textContent,/Intravenosa/);
 set('drug','ciprofloxacino 400 mg IV');a.equal(ids.product.disabled,false);a.equal(ids.product.children.length,2);a.equal(ids.context.hidden,true);
 set('product','cipro-normon-400-iv','change');a.match(ids.drugResult.children[0].textContent,/Intravenosa/);a.equal(ids.context.hidden,false);
 set('drug','ciprofloxacino 500 mg oral');a.equal(ids.product.disabled,true);a.equal(ids.context.hidden,true);
 set('product','cipro-sun-500','change');a.equal(ids.context.hidden,true);
});
test('interfaz: comparación documental exige cálculo, peso, estabilidad y métrica; cambios eliminan fila',()=>{
 const {ids,set,click}=boot();
 set('age','72');set('sex','m','change');set('weight','70');set('creat','1,4');click('calc');
 set('drug','cefuroxima 750 mg');set('product','cefurox-normon-750-iv','change');
 set('renalState','stable','change');set('actualWeight','70');set('metric','crcl_absoluto','change');click('compare');
 a.match(ids.comparison.textContent,/no coincide/);
 set('metric','crcl_normalizado','change');a.equal(ids.normalizedGroup.hidden,false);
 set('normalized','20,1');click('compare');a.match(ids.comparison.textContent,/>20/);
 set('normalized','20');click('compare');a.match(ids.comparison.textContent,/Rango documental coincidente/);
 a.equal(ids.drugResult.querySelectorAll('tr.match').length,1);
 set('creat','4');a.equal(ids.drugResult.querySelectorAll('tr.match').length,0);
 a.equal(ids.normalized.value,'');a.equal(ids.metric.value,'');click('compare');a.match(ids.comparison.textContent,/No seleccionar/);
 click('calc');set('renalState','hd','change');click('compare');a.match(ids.comparison.textContent,/No seleccionar/);
 click('reset');a.equal(ids.value.textContent,'— mL/min');a.equal(ids.context.hidden,true);a.equal(ids.drug.value,'');
});

test('interfaz IV: no quedan controles de FGR para fichas orales, se mantiene bloqueo TFGe y valores manuales',()=>{
 const {ids,set,click}=boot();
 a.equal(ids.gfr,undefined);
 set('age','72');set('sex','m','change');set('weight','70');set('creat','1,4');click('calc');
 set('drug','ciprofloxacino 400 mg');set('product','cipro-normon-400-iv','change');set('renalState','stable','change');
 set('metric','crcl_normalizado','change');set('normalized','30');click('compare');a.match(ids.comparison.textContent,/30–60/);
 set('metric','egfr','change');a.equal(ids.normalized.value,'');a.equal(ids.normalizedGroup.hidden,true);click('compare');a.match(ids.comparison.textContent,/no coincide/);
});
test('P3 interfaz: selecciona Normon exacto, muestra fecha no indicada y bloquea 40 kg',()=>{
 const {ids,set,click}=boot();
 set('drug','cefepima 1 g');a.equal(ids.product.children.length,2);
 set('product','cefep-normon-1g-iv','change');
 const flatten=e=>[e.textContent,...(e.children||[]).flatMap(flatten)].join(' ');
 a.match(flatten(ids.drugResult),/no indicada en ficha/);
 a.match(flatten(ids.drugResult),/peso real >40 kg/);
 set('age','72');set('sex','m','change');set('weight','70');set('creat','1,4');click('calc');
 set('renalState','stable','change');set('metric','crcl_absoluto','change');set('actualWeight','40');click('compare');
 a.match(ids.comparison.textContent,/superior a 40 kg/);
 set('actualWeight','40,01');click('compare');a.match(ids.comparison.textContent,/Rango documental coincidente/);
});
test('P3 interfaz: no redondea una laguna de ceftazidima; no ofrece marcas excluidas',()=>{
 const {ids,set,click}=boot();
 set('drug','meropenem kabi');a.equal(ids.product.disabled,true);
 set('drug','cefepima sala');a.equal(ids.product.disabled,true);
 set('drug','ceftazidima 1 g');set('product','ceftaz-alfagem-1g-iv','change');
 set('age','68');set('sex','m','change');set('weight','55');set('creat','10');click('calc'); // CrCl 5,5
 set('renalState','stable','change');set('metric','crcl_absoluto','change');set('actualWeight','55');click('compare');
 a.match(ids.comparison.textContent,/No existe una regla inequívoca/);
 a.equal(ids.drugResult.querySelectorAll('tr.match').length,0);
});
test('P4: consulta TDM sin control de comparación, conserva fuentes y avisos',()=>{
 const {ids,set}=boot();
 set('drug','vancomicina 1 g');set('product','vanco-normon-1000-iv','change');
 a.equal(ids.context.hidden,true);const flatten=e=>[e.textContent,...(e.children||[]).flatMap(flatten)].join(' ');
 a.match(flatten(ids.drugResult),/monitorización de niveles/);a.match(flatten(ids.drugResult),/85651/);
 set('drug','levofloxacino 500 mg');set('product','levo-normon-500-iv','change');
 a.equal(ids.context.hidden,false);a.match(flatten(ids.drugResult),/125 mg\/48 h/);
 set('drug','soltrim');set('product','soltrim-160-800-iv','change');
 a.equal(ids.context.hidden,true);a.match(flatten(ids.drugResult),/contraindica/);
});
