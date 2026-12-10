// Maqueta editable de Sui Iuris Lex: editor de textos para el cliente.
// Solo se carga fuera del dominio de producción (vea el cargador al final de cada página).
(function(){
window.ED_API='https://script.google.com/macros/s/AKfycbzSn_4EEaFw1qnEH5ZoDo4t3sj92EHyo18XzcWVozgR7Wlwev-ytcObOBEBCFyzB1nyJw/exec';
window.ED_BASE='2026-12-10';
window.ED_STANDALONE=true;

function boot(){
if(window.ED_BOOTED)return;window.ED_BOOTED=true;
var h1=document.querySelector('main h1');var isHome=!!document.querySelector('.hero');
window.ED_PAGE_NAME=isHome?'Inicio':(h1?h1.textContent.replace(/\s+/g,' ').trim():document.title);
var st=document.createElement('style');st.textContent="\n/* Editor del cliente: barra flotante navy/dorado sobre la maqueta */\n.ed-bar{position:fixed;left:calc(12px + env(safe-area-inset-left,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:40;display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 10px 30px rgba(20,33,61,.25);font-family:var(--body);max-width:calc(100vw - 24px - 140px)}\n.ed-bar button,.ed-modal button{font:inherit;font-size:.9rem;font-weight:700;border-radius:8px;padding:.55em .9em;cursor:pointer;border:1px solid var(--line);background:var(--ivory);color:var(--navy)}\n.ed-bar button.on{background:var(--navy);color:#fff;border-color:var(--navy)}\n.ed-bar button.primary,.ed-modal button.primary{background:var(--gold);border-color:var(--gold);color:var(--navy)}\n.ed-count{display:inline-grid;place-items:center;min-width:1.5em;height:1.5em;border-radius:999px;background:var(--navy);color:#fff;font-size:.75rem;margin-left:4px;padding:0 .35em}\n.ed-bar button.on .ed-count{background:var(--gold);color:var(--navy)}\n@media (max-width:560px){.ed-bar{max-width:calc(100vw - 24px)};.float{bottom:calc(84px + env(safe-area-inset-bottom,0px))}}\nbody.editing .float{display:none}\nbody.editing [data-eid]{outline:1px dashed rgba(201,162,74,.7);outline-offset:2px;border-radius:2px;cursor:text}\nbody.editing [data-eid]:hover{outline:2px solid var(--gold)}\nbody.editing [data-eid]:focus{outline:2px solid var(--gold);background:rgba(230,207,146,.22)}\n[data-eid].ed-changed{background:rgba(255,230,140,.35);box-shadow:inset 0 -2px 0 var(--gold)}\n.ed-banner{background:var(--gold);color:var(--navy);font-weight:700;text-align:center;font-size:.92rem;padding-block:8px}\n.ed-banner .wrap{display:flex;gap:8px 16px;flex-wrap:wrap;justify-content:center;align-items:center}\n.ed-note-holder{flex-basis:100%}\nbody:not(.editing) .ed-note-holder{display:none}\n.ed-note-btn{display:none;font:inherit;font-size:.82rem;font-weight:700;border:1px dashed var(--gold);background:#FFF8E1;color:#6B5310;border-radius:6px;padding:.35em .7em;cursor:pointer;margin-bottom:14px}\nbody.editing .ed-note-btn{display:inline-block}\n.ed-notebox{display:block;background:#FFF8E1;border:1px solid #E6CF92;border-radius:8px;padding:10px 12px;margin-bottom:16px;color:#6B5310;font-size:.95rem}\n.ed-notebox b{display:block;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;margin-bottom:4px}\n.ed-notebox textarea{width:100%;min-height:70px;border:1px solid #E6CF92;background:#fff}\n.ed-back{position:fixed;inset:0;z-index:50;background:rgba(20,33,61,.55);display:grid;place-items:center;padding:16px}\n.ed-modal{background:#fff;color:var(--ink);border-radius:12px;max-width:640px;width:100%;max-height:88vh;overflow:auto;padding:24px;display:grid;gap:14px;font-family:var(--body)}\n.ed-modal h2{font-size:1.35rem}\n.ed-modal ol{margin:0;padding-left:1.3em;display:grid;gap:10px}\n.ed-modal .muted{color:var(--muted);font-size:.95rem}\n.ed-modal .row{display:flex;flex-wrap:wrap;gap:8px}\n.ed-list{display:grid;gap:10px}\n.ed-item{border:1px solid var(--line);border-radius:8px;padding:10px 12px;display:grid;gap:4px;font-size:.93rem;min-width:0}\n.ed-item .sec{font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);font-weight:700}\n.ed-item del{color:#8A5A5A}\n.ed-item ins{text-decoration:none;color:var(--navy);font-weight:600}\n.ed-item button{justify-self:start;font-size:.8rem;padding:.3em .7em;font-weight:600}\n.ed-modal textarea.ed-out{width:100%;min-height:160px;font-size:.85rem}\n.ed-toast{position:fixed;left:50%;top:calc(16px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:60;background:var(--navy);color:#fff;padding:.6em 1.1em;border-radius:8px;font-weight:600;font-size:.92rem}\n\n\n.ed-status{font-size:.82rem;font-weight:600;color:var(--muted);padding:0 .5em;white-space:nowrap}\n.ed-status[data-k=\"ok\"]{color:#2E6B3F}\n.ed-status[data-k=\"err\"]{color:#9A3A2E}\n.ed-modal input.ed-pin{font-size:1.2rem;letter-spacing:.2em;max-width:220px}\n";document.head.appendChild(st);
var box=document.createElement('div');box.innerHTML="<div class=\"ed-bar\" role=\"toolbar\" aria-label=\"Herramientas de edici\u00f3n\">\n  <button type=\"button\" id=\"edToggle\">Editar textos</button>\n  <button type=\"button\" id=\"edView\">Mis cambios<span class=\"ed-count\" id=\"edCount\">0</span></button>\n  <button type=\"button\" class=\"primary\" id=\"edSend\">Enviar cambios</button>\n  <button type=\"button\" id=\"edHelp\" aria-label=\"Ayuda\">?</button>\n</div>\n<div class=\"ed-toast\" id=\"edToast\" hidden></div>\n\n<div class=\"ed-back\" id=\"edBack\" hidden><div class=\"ed-modal\" role=\"dialog\" aria-modal=\"true\" id=\"edModal\"></div></div>";while(box.firstChild)document.body.appendChild(box.firstChild);

(function(){
var KEY='suiiurislex-maqueta-cambios-v2'+location.pathname.replace(/index\.html$/,'');
var SEL='.note .wrap,.brand b,.brand small,nav a,.bar .btn span,.eyebrow,h1,h2,h3,p,li,summary,.you,.motto,dt,dd,.trust span,footer .wrap>div,.btn .ed-t,label .ed-t';
var store={t:{},n:{}};
try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.t)store=s;}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}if(window.ED_HOOK&&!window.ED_APPLYING)window.ED_HOOK.changed();}
var $=function(id){return document.getElementById(id)};
var main=document.body;
// envolver textos sueltos de botones y etiquetas para que se puedan editar sin borrar íconos
document.querySelectorAll('.btn,label').forEach(function(b){
  Array.prototype.slice.call(b.childNodes).forEach(function(n){
    if(n.nodeType===3&&n.textContent.trim()){var sp=document.createElement('span');sp.className='ed-t';n.parentNode.insertBefore(sp,n);sp.appendChild(n);}
  });
});
function sectionName(el){
  if(el.closest('header'))return 'Encabezado';
  if(el.closest('footer'))return 'Pie de página';
  if(el.closest('.note'))return 'Aviso superior';
  if(el.closest('.float'))return 'Botón flotante';
  var s=el.closest('section');
  if(s){var e=s.querySelector('.eyebrow');var name=e?(orig[e.dataset.eid]||e.textContent):'Sección';if(!e){var hs=[].slice.call(s.querySelectorAll('h2')).filter(function(h){return h===el||(h.compareDocumentPosition(el)&4);});if(hs.length){var hh=hs[hs.length-1];name=(orig[hh.dataset.eid]||hh.textContent).trim();}}
    if(s.classList.contains('hero'))name='Portada';
    var c=el.closest('.card,.step,.area,details');
    if(c&&c!==el){var h=c.querySelector('h3,summary');if(h&&h!==el)name+=' · '+(orig[h.dataset.eid]||h.textContent).trim();}
    return name.trim();}
  return 'Página';
}
var els=[],orig={},secs={};
document.querySelectorAll(SEL).forEach(function(el){
  if(el.closest('.ed-bar,.ed-back,svg'))return;
  for(var p=el.parentElement;p;p=p.parentElement){if(p.dataset&&p.dataset.eid)return;}
  if(el.querySelector('[data-eid]'))return;
  var id=String(els.length);el.dataset.eid=id;orig[id]=el.innerHTML;els.push(el);
});
var PAGE=window.ED_PAGE_NAME;els.forEach(function(el){var n=sectionName(el);secs[el.dataset.eid]=PAGE&&n.indexOf(PAGE)!==0?PAGE+' · '+n:n;});
function txt(html){var d=document.createElement('div');d.innerHTML=html;return d.textContent.replace(/\s+/g,' ').trim();}
// aplicar cambios guardados
Object.keys(store.t).forEach(function(id){var el=els[id];if(el&&txt(store.t[id])!==txt(orig[id])){el.innerHTML=store.t[id];el.classList.add('ed-changed');}else delete store.t[id];});
// notas por sección
var noteSecs=[];
document.querySelectorAll('main>section, footer').forEach(function(s,i){
  var w=s.querySelector('.wrap');if(!w)return;
  var name=s.classList.contains('hero')?'Portada':(s.tagName==='FOOTER'?'Pie de página':((s.querySelector('.eyebrow')||{}).textContent||'Sección '+(i+1)));
  name=name.trim();noteSecs.push({key:'s'+i,name:name});
  var holder=document.createElement('div');holder.className='ed-note-holder';holder.style.gridColumn='1/-1';
  var btn=document.createElement('button');btn.type='button';btn.className='ed-note-btn';btn.textContent='+ Dejar una nota para esta sección (fotos, colores, ideas...)';
  holder.appendChild(btn);
  var box=document.createElement('div');box.className='ed-notebox';box.hidden=!store.n['s'+i];
  box.innerHTML='<b>Nota para Fernando · '+name.replace(/</g,'&lt;')+'</b>';
  var ta=document.createElement('textarea');ta.id='ed-note-s'+i;ta.placeholder='Escriba aquí lo que desea cambiar en esta sección';ta.value=store.n['s'+i]||'';
  ta.addEventListener('input',function(){if(ta.value.trim())store.n['s'+i]=ta.value;else delete store.n['s'+i];save();count();});
  box.appendChild(ta);holder.appendChild(box);
  btn.addEventListener('click',function(){box.hidden=false;ta.focus();});
  w.insertBefore(holder,w.firstChild);
});
function noteName(k){for(var i=0;i<noteSecs.length;i++)if(noteSecs[i].key===k)return noteSecs[i].name;return k;}
function changes(){var out=[];els.forEach(function(el){var id=el.dataset.eid;var a=txt(orig[id]),b=txt(el.innerHTML);if(a!==b)out.push({id:id,sec:secs[id],antes:a,ahora:b});});return out;}
function count(){var n=changes().length+Object.keys(store.n).length;$('edCount').textContent=n;return n;}
var editing=false;
function setEdit(on){
  editing=on;document.body.classList.toggle('editing',on);
  els.forEach(function(el){if(on)el.setAttribute('contenteditable','true');else el.removeAttribute('contenteditable');});
  if(on)document.querySelectorAll('details').forEach(function(d){d.open=true;});
  $('edToggle').classList.toggle('on',on);$('edToggle').textContent=on?'Terminar de editar':'Editar textos';
  var bn=$('edBanner');if(bn)bn.hidden=!on;
}
var banner=document.createElement('div');banner.className='ed-banner';banner.id='edBanner';banner.hidden=true;
banner.innerHTML='<div class="wrap"><span>Modo edición: toque cualquier texto con borde punteado y escriba. Los cambios se guardan solos.</span></div>';
document.body.insertBefore(banner,document.body.firstChild);
$('edToggle').addEventListener('click',function(){if(!editing&&window.ED_HOOK&&!window.ED_HOOK.canEdit(function(){setEdit(true);}))return;setEdit(!editing);});
// en modo edición, los enlaces y el formulario no navegan
document.addEventListener('click',function(e){
  if(!editing)return;
  var a=e.target.closest('a,summary,button[type=submit]');
  if(a&&!a.closest('.ed-bar,.ed-back,.ed-note-holder'))e.preventDefault();
},true);
document.addEventListener('keydown',function(e){
  var el=e.target.closest&&e.target.closest('[contenteditable=true]');if(!el)return;
  if(e.key==='Enter'&&!/^(P|LI|DD|DIV)$/.test(el.tagName)){e.preventDefault();}
  if(e.key===' '&&el.closest('summary,a,button')){e.preventDefault();document.execCommand('insertText',false,' ');}
});
document.addEventListener('paste',function(e){
  var el=e.target.closest&&e.target.closest('[contenteditable=true]');if(!el)return;
  e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t);
});
document.addEventListener('input',function(e){
  var el=e.target.closest&&e.target.closest('[data-eid]');if(!el)return;
  var id=el.dataset.eid;var ch=txt(el.innerHTML)!==txt(orig[id]);
  el.classList.toggle('ed-changed',ch);
  if(ch)store.t[id]=el.innerHTML;else delete store.t[id];save();count();
});
function toast(m){var t=$('edToast');t.textContent=m;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(function(){t.hidden=true;},2600);}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function report(){
  var c=changes(),lines=['Cambios a la maqueta de Sui Iuris Lex'+(PAGE?' · Página: '+PAGE:''),''];
  c.forEach(function(x,i){lines.push((i+1)+'. '+x.sec);lines.push('   Antes: '+x.antes);lines.push('   Ahora: '+x.ahora);lines.push('');});
  var ks=Object.keys(store.n);
  if(ks.length){lines.push('Notas:');ks.forEach(function(k){lines.push('- '+noteName(k)+': '+store.n[k].trim());});}
  if(!c.length&&!ks.length)lines.push('(Sin cambios)');
  return lines.join('\n');
}
var back=$('edBack'),modal=$('edModal');
function open(html){modal.innerHTML=html;back.hidden=false;var b=modal.querySelector('button');if(b)b.focus();}
function close(){back.hidden=true;}
back.addEventListener('click',function(e){if(e.target===back)close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!back.hidden)close();});
function help(){
  open('<h2>Cómo sugerir cambios</h2><ol>'+
  '<li>Pulse <b>Editar textos</b>. Los textos que se pueden cambiar quedan con un borde punteado.</li>'+
  '<li>Toque un texto y escriba encima, como en un documento. Lo que cambie queda resaltado en amarillo.</li>'+
  '<li>Para pedir algo que no es texto (una foto, un color, quitar o agregar una sección), use <b>Dejar una nota</b> al inicio de cada sección.</li>'+
  (window.ED_API?'<li>Cuando termine, pulse <b>Terminar de editar</b>. Si quiere, use <b>Enviar cambios</b> para avisar por WhatsApp.</li></ol>':'<li>Cuando termine, pulse <b>Enviar cambios</b> y mándelos por WhatsApp.</li></ol>')+
  (window.ED_API?'<p class="muted">Sus cambios se guardan solos en línea. Cualquiera que abra este mismo enlace los verá. Esta maqueta es una vista de prueba: nada de lo que escriba se publica en el sitio real hasta que se apruebe.</p>':'<p class="muted">Sus cambios se guardan en este dispositivo y navegador. Esta maqueta es una vista de prueba: nada de lo que escriba se publica hasta que se apruebe.</p>')+
  '<div class="row"><button type="button" class="primary" id="edGo">Empezar a editar</button><button type="button" id="edX">Cerrar</button></div>');
  $('edGo').onclick=function(){close();if(window.ED_HOOK&&!window.ED_HOOK.canEdit(function(){setEdit(true);}))return;setEdit(true);};$('edX').onclick=close;
  try{localStorage.setItem('suiiurislex-maqueta-ayuda','1');}catch(e){}
}
function view(){
  var c=changes(),ks=Object.keys(store.n),h='<h2>Mis cambios</h2>';
  if(!c.length&&!ks.length)h+='<p class="muted">Todavía no hay cambios. Pulse <b>Editar textos</b> y toque cualquier texto para cambiarlo.</p>';
  h+='<div class="ed-list">';
  c.forEach(function(x){h+='<div class="ed-item"><span class="sec">'+esc(x.sec)+'</span><del>'+esc(x.antes)+'</del><ins>'+esc(x.ahora)+'</ins><div class="row"><button type="button" data-go="'+x.id+'">Ver en la página</button><button type="button" data-undo="'+x.id+'">Restaurar original</button></div></div>';});
  ks.forEach(function(k){h+='<div class="ed-item"><span class="sec">Nota · '+esc(noteName(k))+'</span><span>'+esc(store.n[k])+'</span></div>';});
  h+='</div><div class="row"><button type="button" class="primary" id="edS2">Enviar cambios</button><button type="button" id="edX">Cerrar</button>'+'<button type="button" id="edImp">Ver cambios recibidos</button>'+((c.length||ks.length)?'<button type="button" id="edReset">Borrar todos mis cambios</button>':'')+'</div>';
  open(h);
  $('edX').onclick=close;$('edS2').onclick=send;$('edImp').onclick=imp;
  var r=$('edReset');if(r)r.onclick=function(){
    if(r.dataset.sure){els.forEach(function(el){el.innerHTML=orig[el.dataset.eid];el.classList.remove('ed-changed');});store={t:{},n:{}};save();document.querySelectorAll('.ed-notebox textarea').forEach(function(t){t.value='';t.parentNode.hidden=true;});count();view();toast('Se restauró la maqueta original');}
    else{r.dataset.sure='1';r.textContent='Pulse otra vez para confirmar';}
  };
  modal.querySelectorAll('[data-undo]').forEach(function(b){b.onclick=function(){var id=b.dataset.undo;els[id].innerHTML=orig[id];els[id].classList.remove('ed-changed');delete store.t[id];save();count();view();};});
  modal.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){close();var el=els[b.dataset.go];var tr=el.closest('.tramite');if(tr&&location.hash!=='#'+tr.id)location.hash=tr.id;var d=el.closest('details');if(d)d.open=true;el.scrollIntoView({behavior:'smooth',block:'center'});};});
}
function send(){
  var t=report(),n=count();
  if(!n){view();return;}
  var url='https://wa.me/?text='+encodeURIComponent(t);
  var long=url.length>6000;
  open('<h2>Enviar cambios</h2><p class="muted">Tiene '+n+' cambio'+(n===1?'':'s')+'. Puede mandarlos por WhatsApp o copiarlos y pegarlos en un mensaje.</p>'+
  '<textarea class="ed-out" id="edOut" readonly>'+esc(t)+'</textarea>'+
  (long?'<p class="muted">El texto es largo para enviarlo directo. Pulse <b>Copiar texto</b> y péguelo en el chat de WhatsApp.</p>':'')+
  '<div class="row">'+(long?'':'<a class="btn btn-wa" id="edWa" href="'+url+'" target="_blank" rel="noopener">Abrir WhatsApp</a>')+
  '<button type="button" class="primary" id="edCopy">Copiar texto</button>'+
  (window.ED_STANDALONE?'<button type="button" id="edDl">Descargar archivo</button>':'')+
  '<button type="button" id="edX">Cerrar</button></div>');
  $('edX').onclick=close;
  $('edCopy').onclick=function(){var ta=$('edOut');
    function fb(){ta.focus();ta.select();try{document.execCommand('copy');toast('Texto copiado. Péguelo en WhatsApp.');}catch(e){toast('Seleccione el texto y cópielo');}}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast('Texto copiado. Péguelo en WhatsApp.');},fb);else fb();};
  var dl=$('edDl');if(dl)dl.onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download='Cambios-maqueta-Sui-Iuris-Lex.txt';document.body.appendChild(a);a.click();a.remove();};
}
function applyText(t){
  var lines=t.replace(/\r/g,'').split('\n'),ok=0,miss=[],inNotes=false,lastNote=null;
  for(var i=0;i<lines.length;i++){
    var L=lines[i];
    if(/^\s*Notas:\s*$/.test(L)){inNotes=true;continue;}
    if(inNotes){
      var m=L.match(/^\s*-\s*(.+?):\s(.*)$/);
      var hit=null;if(m)noteSecs.forEach(function(ns){if(ns.name===m[1].trim())hit=ns.key;});
      if(hit){store.n[hit]=m[2];lastNote=hit;ok++;}
      else if(lastNote&&L.trim())store.n[lastNote]+='\n'+L.trim();
      continue;
    }
    var a=L.match(/^\s*Antes:\s?(.*)$/);
    if(a&&i+1<lines.length){var b=lines[i+1].match(/^\s*Ahora:\s?(.*)$/);if(!b)continue;i++;
      var antes=a[1].replace(/\s+/g,' ').trim(),ahora=b[1].trim(),found=null;
      els.forEach(function(el){if(found===null&&txt(orig[el.dataset.eid])===antes)found=el;});
      if(found){found.textContent=ahora;var id=found.dataset.eid;store.t[id]=found.innerHTML;found.classList.add('ed-changed');ok++;}
      else miss.push(antes);
    }
  }
  document.querySelectorAll('.ed-notebox textarea').forEach(function(ta){var k=ta.id.replace('ed-note-','');ta.value=store.n[k]||'';ta.parentNode.hidden=!store.n[k];});
  save();count();return {ok:ok,miss:miss};
}
function imp(){
  open('<h2>Ver cambios recibidos</h2><p class="muted">Pegue aquí el mensaje de cambios que le enviaron. Los cambios se aplican a la página y quedan resaltados en amarillo.</p>'+
  '<textarea class="ed-out" id="edIn" placeholder="Cambios a la maqueta de Sui Iuris Lex..."></textarea><p class="muted" id="edImpMsg"></p>'+
  '<div class="row"><button type="button" class="primary" id="edApply">Aplicar cambios</button><button type="button" id="edX">Cerrar</button></div>');
  $('edX').onclick=close;
  $('edApply').onclick=function(){var r=applyText($('edIn').value);
    if(!r.ok&&!r.miss.length){$('edImpMsg').textContent='No se encontraron cambios en ese texto. Pegue el mensaje completo, desde "Cambios a la maqueta".';return;}
    if(r.miss.length){$('edImpMsg').innerHTML='Se aplicaron '+r.ok+'. No se encontró el texto original de '+r.miss.length+': '+r.miss.map(esc).join(' | ');}
    else{close();toast('Se aplicaron '+r.ok+' cambios');document.body.classList.add('editing-preview');var f=document.querySelector('.ed-changed');if(f)f.scrollIntoView({behavior:'smooth',block:'center'});}
  };
}
$('edView').onclick=view;$('edSend').onclick=send;$('edHelp').onclick=help;
function syncNotes(){document.querySelectorAll('.ed-notebox textarea').forEach(function(ta){var k=ta.id.replace('ed-note-','');ta.value=store.n[k]||'';ta.parentNode.hidden=!store.n[k];});}
window.ED={els:els,orig:orig,txt:txt,getStore:function(){return store;},setStore:function(x){store=x;},syncNotes:syncNotes,toast:toast,open:open,close:close,count:count,changes:changes,report:report,setEdit:setEdit,isEditing:function(){return editing;},esc:esc,$:$,saveLocal:function(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}};
count();
var seen=false;try{seen=!!localStorage.getItem('suiiurislex-maqueta-ayuda');}catch(e){}
if(window.ED_PRELOAD){var r0=applyText(window.ED_PRELOAD);setTimeout(function(){toast('Vista previa con '+r0.ok+' cambios recibidos, resaltados en amarillo');},300);}else if(location.hash==='#ver-cambios')setTimeout(imp,300);else if(!seen)setTimeout(help,400);
})();


(function(){
var API=window.ED_API,E=window.ED;if(!API||!E)return;
var PINK='suiiurislex-maqueta-pin',pin='';try{pin=localStorage.getItem(PINK)||'';}catch(e){}
var lastAt=null,timer=null,saving=false,dirty=false;
var pill=document.createElement('span');pill.className='ed-status';pill.setAttribute('role','status');document.querySelector('.ed-bar').appendChild(pill);
function status(t,k){pill.textContent=t;pill.dataset.k=k||'';}
function hora(at){try{return new Date(at).toLocaleTimeString('es-SV',{hour:'numeric',minute:'2-digit'});}catch(e){return '';}}
var ALLOW={EM:1,B:1,STRONG:1,I:1,BR:1,SMALL:1};
function clean(html){var t=document.createElement('template');t.innerHTML=String(html||'');
  (function walk(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){
    if(c.nodeType===1){walk(c);
      if(ALLOW[c.tagName]){while(c.attributes.length)c.removeAttribute(c.attributes[0].name);}
      else{var f=document.createDocumentFragment();if(c.tagName==='DIV'||c.tagName==='P')f.appendChild(document.createElement('br'));while(c.firstChild)f.appendChild(c.firstChild);c.replaceWith(f);}
    }else if(c.nodeType!==3)c.remove();});})(t.content);
  var d=document.createElement('div');d.appendChild(t.content);return d.innerHTML;}
var PATH=location.pathname.replace(/index\.html$/,'').replace(/^.*?\/suiiurislex-maqueta/,'')||'/';
var remote={base:window.ED_BASE,pages:{}},lastFull=null;
function norm(st){return (st&&st.base===window.ED_BASE&&st.pages)?st:{base:window.ED_BASE,pages:{}};}
function serialize(){var s=E.getStore(),t={},ch={};E.changes().forEach(function(c){ch[c.id]=c.sec;});Object.keys(s.t).forEach(function(id){t[id]={a:E.txt(E.orig[id]),h:clean(s.t[id]),s:ch[id]||''};});return {t:t,n:s.n,p:window.ED_PAGE_NAME||'Inicio'};}
function allRows(st){var rows=[];Object.keys(st.pages).sort().forEach(function(p){var pg=st.pages[p]||{},t=pg.t||{},n=pg.n||{},pn=pg.p||p;
  Object.keys(t).forEach(function(id){var d=document.createElement('div');d.innerHTML=clean(t[id].h);rows.push([t[id].s||pn,t[id].a,d.textContent.replace(/\s+/g,' ').trim()]);});
  Object.keys(n).forEach(function(k){if(n[k]&&n[k].trim())rows.push(['Nota · '+pn,k,n[k]]);});});return rows;}
function applyState(st){
  window.ED_APPLYING=true;
  var s={t:{},n:{}};
  E.els.forEach(function(el){el.innerHTML=E.orig[el.dataset.eid];el.classList.remove('ed-changed');});
  st=norm(st).pages[PATH]||{t:{},n:{}};
  var t=(st&&st.t)||{};
  Object.keys(t).forEach(function(id){var c=t[id];if(!c||typeof c.a!=='string')return;var el=E.els[id];
    if(!el||E.txt(E.orig[id])!==c.a){el=null;E.els.forEach(function(x){if(!el&&E.txt(E.orig[x.dataset.eid])===c.a)el=x;});}
    if(el){var h=clean(c.h);el.innerHTML=h;if(E.txt(h)!==c.a){el.classList.add('ed-changed');s.t[el.dataset.eid]=h;}else el.innerHTML=E.orig[el.dataset.eid];}});
  var n=(st&&st.n)||{};Object.keys(n).forEach(function(k){if(typeof n[k]==='string'&&n[k].trim())s.n[k]=n[k];});
  E.setStore(s);E.syncNotes();E.count();E.saveLocal();
  window.ED_APPLYING=false;
}
function load(first){
  return fetch(API+(API.indexOf('?')<0?'?':'&')+'t='+Date.now()).then(function(r){return r.json();}).then(function(r){
    if(!r||!r.ok)throw new Error('respuesta');
    if(r.at!==lastAt){lastAt=r.at;remote=norm(r.state);if(!E.isEditing()&&!dirty)applyState(r.state);}
    status(r.at?'Guardado en línea · '+hora(r.at):'Sin cambios guardados todavía','ok');
  }).catch(function(){status(first?'No se pudieron cargar los cambios guardados':'Sin conexión','err');});
}
function post(body){return fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}).then(function(r){return r.json();});}
function push(){
  if(saving){clearTimeout(timer);timer=setTimeout(push,800);return;}
  saving=true;dirty=false;status('Guardando…');
  fetch(API+(API.indexOf('?')<0?'?':'&')+'t='+Date.now()).then(function(r){return r.json();}).then(function(r){if(r&&r.ok)remote=norm(r.state);},function(){}).then(function(){
  var full=lastFull={base:window.ED_BASE,pages:JSON.parse(JSON.stringify(remote.pages||{}))};
  var mine=serialize();if(Object.keys(mine.t).length||Object.keys(mine.n).length)full.pages[PATH]=mine;else delete full.pages[PATH];
  return post({pin:pin,state:full,filas:allRows(full)});}).then(function(r){
    if(r&&r.ok&&lastFull)remote=lastFull;
    saving=false;
    if(r&&r.ok){lastAt=r.at;if(!dirty)status('Guardado en línea · '+hora(r.at),'ok');}
    else if(r&&r.error==='pin'){pin='';try{localStorage.removeItem(PINK);}catch(e){}dirty=true;status('El PIN no es válido','err');E.setEdit(false);askPin(function(){E.setEdit(true);push();});}
    else{dirty=true;status('No se guardó. Reintentando…','err');timer=setTimeout(push,5000);}
  }).catch(function(){saving=false;dirty=true;status('Sin conexión. Reintentando…','err');timer=setTimeout(push,5000);});
}
function askPin(cb){
  E.open('<h2>PIN para editar</h2><p class="muted">Escriba el PIN que le dio Fernando. Solo se pide una vez en este dispositivo.</p>'+
  '<form id="edPinF" style="background:none;border:0;padding:0"><label for="edPin">PIN<input class="ed-pin" id="edPin" inputmode="numeric" autocomplete="off"></label><p class="muted" id="edPinMsg"></p>'+
  '<div class="row"><button type="submit" class="primary">Continuar</button><button type="button" id="edX">Cancelar</button></div></form>');
  E.$('edX').onclick=E.close;
  E.$('edPinF').onsubmit=function(ev){ev.preventDefault();var v=E.$('edPin').value.trim();if(!v)return;
    E.$('edPinMsg').textContent='Verificando…';
    post({action:'check',pin:v}).then(function(r){
      if(r&&r.ok){pin=v;try{localStorage.setItem(PINK,v);}catch(e){}E.close();cb();}
      else E.$('edPinMsg').textContent='Ese PIN no es correcto. Revíselo e intente de nuevo.';
    }).catch(function(){E.$('edPinMsg').textContent='No hay conexión. Revise su internet e intente de nuevo.';});
  };
  setTimeout(function(){var i=E.$('edPin');if(i)i.focus();},50);
}
window.ED_HOOK={
  changed:function(){dirty=true;status('Guardando…');clearTimeout(timer);timer=setTimeout(push,1200);},
  canEdit:function(cb){if(pin)return true;askPin(cb);return false;}
};
// al terminar de editar, traer lo último
var tg=E.$('edToggle');tg.addEventListener('click',function(){if(!E.isEditing()&&!dirty&&!saving)load(false);});
E.$('edSend').firstChild.textContent='Avisar por WhatsApp';
status('Cargando cambios…');
load(true);
setInterval(function(){if(document.visibilityState==='visible'&&!E.isEditing()&&!dirty&&!saving)load(false);},20000);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&!E.isEditing()&&!dirty&&!saving)load(false);});
window.addEventListener('beforeunload',function(e){if(dirty||saving){e.preventDefault();e.returnValue='';}});
})();

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
