(function(root){
'use strict';
const fields=['protein','carbs','fat','fiber'];
const blank=()=>({version:2,food:[],plan:[],training:[],water:{},library:[]});
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const num=v=> (typeof v==='number'||typeof v==='string'&&v.trim()!=='')&&Number.isFinite(Number(v))&&Number(v)>=0?Number(v):null;
function normalize(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return blank();
 const out=blank();
 for(const key of ['food','plan','training','library']){
  const used=new Set();
  out[key]=(Array.isArray(raw[key])?raw[key]:[]).filter(x=>x&&typeof x==='object'&&!Array.isArray(x)).map(x=>{
   const y={...x};
   if(typeof y.id!=='string'||!y.id||used.has(y.id))y.id=uid();
   used.add(y.id);
   if(key==='food'||key==='library'){
    for(const k of fields)y[k]=num(y[k])??'';
    if(key==='food')y.quantity=num(y.quantity)>0?num(y.quantity):1;
   }
   return y;
  });
 }
 if(raw.water&&typeof raw.water==='object'&&!Array.isArray(raw.water))for(const [k,v] of Object.entries(raw.water))if(/^\d{4}-\d{2}-\d{2}$/.test(k))out.water[k]=Math.floor(num(v)??0);
 return out;
}
function parseLabel(text){
 const values={}, warnings=[];
 const lines=String(text).replace(/\r/g,'').split('\n').map(s=>s.trim());
 const serving=lines.find(l=>/^serving\s+size\b/i.test(l));
 if(serving){const v=serving.replace(/^serving\s+size\s*[:\-]?\s*/i,'').trim()||lines[lines.indexOf(serving)+1]||''; if(v){values.serving=v.replace(/\((\d+(?:[.,]\d+)?)9\)/,'($1g)');if(v!==values.serving)warnings.push('serving: check corrected gram unit.');}}
 const multi=/per\s+100\s*g.*per\s+(?:serving|portion)|per\s+(?:serving|portion).*per\s+100\s*g/i.test(text.replace(/\n/g,' '));
 if(!values.serving&&/\bper\s+100\s*g\b/i.test(text)&&!multi)values.serving='100 g';
 if(multi){warnings.push('Multiple nutrition columns detected. Check the serving basis and enter values manually.');return {values,warnings};}
 const labels={protein:/^protein\b/i,carbs:/^(?:total\s+)?carb(?:ohydrates?)?s?\.?(?=\s|\d|:)/i,fat:/^(?:total\s+)?fat\b/i,fiber:/^(?:dietary\s+)?fib(?:er|re)\b/i};
 const masses=(values.serving||'').match(/(\d+(?:[.,]\d+)?)\s*g\b/gi);
 const servingMass=masses?Number(masses[masses.length-1].replace(/\s*g$/i,'').replace(',','.')):null;
 for(const [key,label] of Object.entries(labels)){
  const line=lines.find(l=>label.test(l));if(!line)continue;
  const rest=line.replace(label,'').replace(/^\s*[:\-]?\s*/,'').replace(/^O(?=\s*g\b)/i,'0').replace(/^\.(?=\d)/,'0.').replace(/^less\s+than\s*/i,'<'); if(/^<\s*\d/.test(rest)){warnings.push(key+': less-than value; left blank rather than assuming zero.');continue;}
  let m=rest.match(/^(\d+(?:[.,]\d+)?)\s*[gG]\b/),n,guess=false;
  if(m){n=Number(m[1].replace(',','.'));if(/\b\d+(?:[.,]\d+)?\s*g\b.*\b\d+(?:[.,]\d+)?\s*g\b/i.test(rest))warnings.push(key+': multiple column values; verify the serving basis.');}
  else if((m=rest.match(/^(\d+(?:[.,]\d+)?)\s*9(?=\s|%|$)/))){n=Number(m[1].replace(',','.'));guess=true;}
  else if((m=rest.match(/^(\d+(?:[.,]\d+)?)(?=\s|$)(?!\s*%)/))){n=Number(m[1].replace(',','.'));guess=true;}
  else if(/^<\s*\d/.test(rest)){warnings.push(key+': less-than value; enter manually if desired.');continue;}
  if(n===undefined||!Number.isFinite(n))continue;
  if(n>1000||(servingMass!==null&&n>servingMass)){warnings.push(key+': value exceeds plausible serving mass; enter manually.');continue;}
  values[key]=n;
  if(guess)warnings.push(key+': check '+n+' g (unit unclear).');
 }
 if(values.fiber!=null&&values.carbs!=null&&values.fiber>values.carbs&&/total carbohydrate/i.test(text)){delete values.fiber;warnings.push('fiber: greater than total carbohydrate; check manually.');}
 if(servingMass!==null&&['protein','carbs','fat'].every(k=>values[k]!=null)&&values.protein+values.carbs+values.fat>servingMass+2)warnings.push('Combined nutrients exceed the serving mass; verify all values.');
 if(servingMass!==null&&!/total carbohydrate/i.test(text)&&values.fiber!=null){const s=['protein','carbs','fat','fiber'].reduce((a,k)=>a+(values[k]||0),0);if(s>servingMass+2)warnings.push('Protein, carbs, fat and fibre together exceed the serving mass; check fibre and other values.');}
 return {values,warnings};
}
function totals(foods){return Object.fromEntries(fields.map(k=>{let total=0,count=0;for(const f of foods){const n=num(f[k]);if(n!==null){total+=n*(num(f.quantity)>0?num(f.quantity):1);count++;}}return [k,{total,count}];}));}
const api={fields,blank,uid,num,normalize,parseLabel,totals};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FuelCore=api;
})(globalThis);
