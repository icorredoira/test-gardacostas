const $=document.getElementById("v"),nav=document.getElementById("nav");
const load=()=>{try{return JSON.parse(localStorage.getItem("tg1"))||{}}catch(e){return{}}};
const st=Object.assign({bad:[],badSp:[],stats:{},mode:"all"},load());
const save=()=>{try{localStorage.setItem("tg1",JSON.stringify(st))}catch(e){}};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const add=(...x)=>$.append(...x);
const btn=(text,fn,cls)=>{const b=el("button",text,cls);b.onclick=fn;return b};
const inMode=a=>st.mode==="all"||(st.mode==="ag"?a!=="f":a==="c"||a==="f");
const sel=(opts,val,fn)=>{const s=el("select");opts.forEach(([v,t])=>s.add(new Option(t,v)));s.value=val;s.onchange=()=>fn(s.value);return s};
let tab="test";
const tabs={test:["Temas",home],casos:["Casos",cases],esp:["Especies",species],bad:["Fallos",fails],prog:["Progreso",progress]};
const rec=(k,right)=>{const o=st.stats[k]||(st.stats[k]={a:0,n:0});o.n++;if(right)o.a++};
function go(k){tab=k;nav.replaceChildren(...Object.entries(tabs).map(([id,[n]])=>{const b=btn(n,()=>go(id));b.setAttribute("aria-current",id===k);return b}));$.replaceChildren();tabs[k][1]();scrollTo(0,0)}
function home(){
 add(sel([["all","Todo"],["ag","Agentes (general + específica)"],["fol","FOL: parte general"]],st.mode,v=>{st.mode=v;save();go("test")}));
 const ts=T.filter(t=>inMode(t[2])),qs=Q.filter(q=>ts.some(t=>t[0]===q.t));
 add(btn("Simulacro mezclado (hasta 40)",()=>run(mix(qs).slice(0,40)),"pri"));
 [["c","General común"],["u","Unión Europea (agentes)"],["f","Solo FOL"],["e","Específica de agentes"]].forEach(([a,name])=>{
  const g=ts.filter(t=>t[2]===a);if(!g.length)return;add(el("h2",name));
  g.forEach((t,i)=>{const l=Q.filter(q=>q.t===t[0]);add(btn(`${i+1}. ${t[1]} · ${l.length}`,()=>run(mix(l))))})});
}
function run(list,back="test"){
 let i=0,ok=0,ko=0,blank=0;
 const step=()=>{
  $.replaceChildren();scrollTo(0,0);
  if(i>=list.length){const net=ok-ko/4,n=list.length;
   add(el("h2","Resultado"),el("div",`Aciertos ${ok} · Fallos ${ko} · En blanco ${blank}`,"card"),el("p",`Nota con penalización de 1/4: ${Math.max(0,net/n*10).toFixed(2)} sobre 10`),btn("Repetir",()=>run(mix(list),back),"pri"),btn("Volver",()=>go(back)));return}
  const q=list[i];let done=false;
  add(el("p",`Pregunta ${i+1} de ${list.length}`,"mu"),el("div",q.q,"card"));
  const next=()=>{i++;step()};
  const skip=btn("Dejar en blanco",()=>{blank++;next()});
  const opts=mix(q.o).map(o=>{const b=btn(o,()=>{
   if(done)return;done=true;const right=o===q.o[0];
   if(right){ok++;st.bad=st.bad.filter(x=>x!==q.id)}else{ko++;if(!st.bad.includes(q.id))st.bad.push(q.id)}
   rec(q.t,right);save();b.classList.add(right?"ok":"no");opts.forEach(x=>{if(x.textContent===q.o[0])x.classList.add("ok")});
   skip.remove();add(el("p",(right?"Correcto. ":"Incorrecto. ")+"Ref.: "+q.r),btn("Siguiente",next,"pri"))});return b});
  add(...opts,skip,btn("Salir",()=>go(back)));
 };step();
}
const caseQs=()=>C.flatMap(c=>c[2].map(s=>{const p=s.split("|");return{id:c[0]+"-"+p[0].slice(0,30),t:"caso",q:`${c[1]} ${p[0]}`,o:p.slice(1,5),r:p[5]}}));
function cases(){const all=caseQs();add(el("p","Situaciones inventadas para practicar.","mu"));C.forEach(c=>add(btn(c[0],()=>run(all.filter(q=>q.id.startsWith(c[0]+"-")),"casos"))))}
function fails(){const l=Q.concat(caseQs()).filter(q=>st.bad.includes(q.id)),sp=S.filter(x=>st.badSp.includes(x.s));
 if(!l.length&&!sp.length){add(el("p","No tienes fallos pendientes. Salen de esta lista cuando los aciertas."));return}
 if(l.length)add(el("h2",`Preguntas: ${l.length} pendientes`),btn("Repasar mis fallos",()=>run(mix(l),"bad"),"pri"));
 if(sp.length){add(el("h2",`Especies: ${sp.length} pendientes`),btn("Repasar con nombre científico",()=>spq(false,sp,"bad"),"pri"),btn("Repasar con fotos",()=>spq(true,sp,"bad"),"pri"),el("p",sp.map(x=>x.n).join(" · "),"mu"))}}
function progress(){
 const row=(name,o)=>{const p=o&&o.n?Math.round(o.a/o.n*100):null,c=el("div",null,"card");c.append(el("strong",name),el("p",p==null?"Sin hacer":`${p} % de aciertos · ${o.a} de ${o.n}`,"mu"));
  const bar=el("div",null,"bar"),f=el("i");f.style.width=(p||0)+"%";bar.append(f);c.append(bar);return c};
 const tot=Object.values(st.stats).reduce((t,o)=>({a:t.a+o.a,n:t.n+o.n}),{a:0,n:0});
 add(el("p","Se cuentan todas tus respuestas desde que se guardan. Los peores temas, primero.","mu"),row("Total",tot));
 const rows=T.map(t=>[t,st.stats[t[0]]]),done=rows.filter(r=>r[1]&&r[1].n>=3).sort((a,b)=>a[1].a/a[1].n-b[1].a/b[1].n);
 if(done.length>=1)add(btn("Practicar mis 3 temas más flojos",()=>run(mix(Q.filter(q=>done.slice(0,3).some(r=>r[0][0]===q.t))).slice(0,30),"prog"),"pri"));
 add(el("h2","Por tema"));
 done.forEach(([t,o])=>add(row(t[1],o)));
 const none=rows.filter(r=>!r[1]||r[1].n<3);if(none.length){add(el("h2","Aún sin datos (menos de 3 respuestas)"),el("p",none.map(r=>r[0][1]).join(" · "),"mu"))}
 if(st.stats.sp)add(el("h2","Especies"),row("Test de especies",st.stats.sp));
 add(btn("Borrar mi progreso",()=>{if(confirm("¿Borrar el progreso? Los fallos pendientes se mantienen.")){st.stats={};save();go("prog")}}))}
// Fotos propias: se guardan solo en este navegador
const db=()=>new Promise((res,rej)=>{const r=indexedDB.open("tg-fotos",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const op=async(mode,fn)=>{const d=await db();return new Promise((res,rej)=>{const t=d.transaction("f",mode),r=fn(t.objectStore("f"));t.oncomplete=()=>res(r.result);t.onerror=t.onabort=()=>rej(t.error)})};
// Fotos incluidas en la app; una foto propia la sustituye
const PH="Acanthocardia_echinata Acanthocardia_tuberculata Aequipecten_opercularis Alloteuthis_spp Anguilla_anguilla Argentina_sphyraena Atherina_presbyter Belone_belone Boops_boops Brama_brama Callista_chione Cancer_pagurus Cerastoderma_edule Chaceon_affinis Chamelea_gallina Chelon_labrosus Ciliata_mustela Conger_conger Coris_julis Crassostrea_gigas Dicentrarchus_labrax Dicologlossa_cuneata Diplodus_sargus Donax_spp Dosinia_exoleta Echinus_esculentus Eledone_cirrhosa Engraulis_encrasicolus Ensis_magnus Ensis_siliqua Epinephelus_marginatus Gaidropsarus_spp Glycymeris_glycymeris Haliotis_tuberculata Helicolenus_dactylopterus Homarus_gammarus Hyperoplus_lanceolatus Illex_coindetii Labrus_bergylta Labrus_mixtus Laevicardium_crassum Lepidorhombus_boscii Liocarcinus_corrugatus Littorina_littorea Loligo_vulgaris Lophius_budegassa Lophius_piscatorius Lutraria_lutraria Maja_brachydactyla Merlangius_merlangus Merluccius_merluccius Micromesistius_poutassou Mimachlamys_varia Molva_dypterygia Molva_molva Mullus_surmuletus Mytilus_galloprovincialis Necora_puber Nephrops_norvegicus Octopus_vulgaris Ostrea_edulis Pagellus_acarne Pagellus_bogaraveo Pagellus_erythrinus Pagrus_pagrus Palaemon_serratus Palinurus_elephas Paracentrotus_lividus Patella_spp Pecten_maximus Phycis_spp Platichthys_flesus Pleuronectes_platessa Pollachius_pollachius Pollachius_virens Pollicipes_pollicipes Polyprion_americanus Raja_clavata Ruditapes_decussatus Ruditapes_philippinarum Sardina_pilchardus Sarpa_salpa Scomber_colias Scomber_scombrus Scomberesox_saurus Scophthalmus_maximus Scophthalmus_rhombus Scorpaena_spp Scyliorhinus_canicula Scyliorhinus_stellaris Scyllarus_arctus Sepia_elegans Sepia_officinalis Serranus_cabrilla Solea_solea Solen_marginatus Sparus_aurata Spisula_solida Spondyliosoma_cantharus Sprattus_sprattus Squalus_acanthias Symphodus_spp Thunnus_alalunga Thunnus_thynnus Trachurus_trachurus Trigla_spp Trisopterus_luscus Trisopterus_minutus Venerupis_aurea Venerupis_corrugata Venerupis_rhomboides Venus_verrucosa Xiphias_gladius Zeus_faber".split(" ");
const inc=k=>{const f=k.replace(" ","_").replace(/\.$/,"");return PH.includes(f)?`img/${f}.jpg`:null};
const getImg=k=>op("readonly",s=>s.get(k)).catch(()=>null).then(d=>d||inc(k));
const shrink=file=>new Promise((res,rej)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=el("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",.8))};im.onerror=rej;im.src=u});
let grp="Peces";
function species(){
 add(btn("Test: nombre científico",()=>spq(false),"pri"),btn("Test con fotos",()=>spq(true),"pri"));
 add(sel([...new Set(S.map(s=>s.g))].map(g=>[g,g]),grp,v=>{grp=v;go("esp")}));
 S.filter(s=>s.g===grp).forEach(s=>{
  const c=el("div",null,"card"),img=el("img"),msg=el("p",null,"mu"),lab=el("label","Añadir o cambiar foto","file"),inp=el("input");
  inp.type="file";inp.accept="image/*";img.hidden=true;img.alt=s.n;
  const show=d=>{if(d){img.src=d;img.hidden=false}};getImg(s.s).then(show);
  inp.onchange=async()=>{try{const d=await shrink(inp.files[0]);await op("readwrite",o=>o.put(d,s.s));show(d);msg.textContent="Foto guardada."}catch(e){msg.textContent="No se pudo guardar la foto."}};
  lab.append(inp);c.append(el("strong",s.n),el("p",s.s,"mu"),...(s.a?[el("p","También: "+s.a)]:[]),el("p",s.k),img,lab,msg);add(c)});
}
async function spq(photos,list,back="esp"){
 let pool=list||S,imgs=[];
 if(photos){imgs=await Promise.all(S.map(s=>getImg(s.s)));pool=pool.filter(s=>imgs[S.indexOf(s)]);
  if(!pool.length){$.replaceChildren(el("p","Añade primero alguna foto en las fichas."),btn("Volver",()=>go(back)));return}}
 let ok=0,n=0;const queue=mix(pool).slice(0,20);
 const step=()=>{$.replaceChildren();scrollTo(0,0);const s=queue[n];
  if(!s){add(el("h2",`${ok} de ${queue.length} aciertos`),btn("Otra ronda",()=>spq(photos,list,back),"pri"),btn("Volver",()=>go(back)));return}
  add(el("p",`${n+1} de ${queue.length}`,"mu"));
  if(photos){const im=el("img");im.src=imgs[S.indexOf(s)];im.alt="Especie a identificar";add(im)}else add(el("div",`¿Nombre científico de: ${s.n}${s.a?` (${s.a})`:""}?`,"card"));
  const label=x=>photos?x.n:x.s;let done=false;
  const others=mix(S.filter(x=>x!==s&&x.g===s.g)).concat(mix(S.filter(x=>x.g!==s.g))).slice(0,3);
  const opts=mix([s,...others]).map(x=>{const b=btn(label(x),()=>{if(done)return;done=true;if(x===s){ok++;st.badSp=st.badSp.filter(k=>k!==s.s)}else{b.classList.add("no");if(!st.badSp.includes(s.s))st.badSp.push(s.s)}rec("sp",x===s);save();opts.forEach(o=>{if(o.textContent===label(s))o.classList.add("ok")});add(el("p",`${s.n}${s.a?` (también: ${s.a})`:""}. ${s.s}. ${s.k}.`),btn("Siguiente",()=>{n++;step()},"pri"))});return b});
  add(...opts,btn("Salir",()=>go(back)))};step();
}
go("test");
