const projects=[
{title:"Macro Comercial",icon:"▦",type:"professional",label:"HARDCOD3 · FULL STACK",desc:"Plataforma mayorista B2B con un catálogo de más de 460 productos y gestión interna de cotizaciones.",features:["Catálogo con búsqueda y filtros por categoría y atributos.","Cotizaciones multiproducto, seguimiento por estado y exportación de reportes.","Diseño e implementación del pipeline CI/CD."],stack:["Node.js","Medusa.js","Next.js","TypeScript","PostgreSQL","Docker","Kubernetes"],links:[["Ver plataforma","https://macrocomercial.com/cr"]]},
{title:"ICON Promos",icon:"◈",type:"professional",label:"HARDCOD3 · FULL STACK",desc:"Plataforma para crear y administrar campañas promocionales independientes.",features:["Editor visual, vista previa y animaciones estacionales.","Gestión por tienda mediante PIN en iPad y registro de participantes.","Utilizada en producción en una campaña de Halloween."],stack:["Next.js","Supabase"]},
{title:"Stream CRM",icon:"⌘",type:"personal",label:"PROYECTO PERSONAL · EN DESARROLLO",desc:"CRM distribuido diseñado con límites de servicio, bases de datos separadas y Clean Architecture.",features:["Servicios de autenticación, clientes y notificaciones implementados en desarrollo.","JWT, 2FA, multisesiones, preferencias de notificación y comunicación en tiempo real.","Arquitectura asíncrona con RabbitMQ, Redis y patrones de resiliencia."],stack:["Node.js","TypeScript","PostgreSQL","RabbitMQ","Redis","Socket.IO","Docker"],links:[["Repositorio","https://github.com/nrv23/StreamCRM-App"]]},
{title:"Aboxplan — Abbott",icon:"◎",type:"professional",label:"LOYMARK · BACKEND",desc:"Mantenimiento y evolución de la plataforma principal de lealtad de Abbott Costa Rica.",features:["Reglas complejas de acumulación, redención y expiración de puntos.","Gestión de pacientes, cuentas, facturas y promociones.","Integraciones Salesforce, GPass y lectura de facturas con Google OCR."],stack:["Node.js","MySQL","REST"]},
{title:"API de cupones de descuento",icon:"▧",type:"professional",label:"LOYMARK · BACKEND",desc:"Servicio interno de cupones de descuento utilizado en seis países.",features:["Reglas de cupones por producto, país, beneficiario y vencimiento.","Más de 30.000 activaciones en aproximadamente dos años en producción.","Generación masiva, transacciones y reportes asíncronos con streams."],stack:["Node.js","MySQL","Procesos hijo","Flujos de datos"]},
{title:"API POS para farmacias",icon:"＋",type:"professional",label:"LOYMARK · BACKEND",desc:"API para que farmacias afiliadas registren transacciones de lealtad desde sus sistemas POS.",features:["Validación de pacientes, estados de cuenta, puntos y redenciones.","Registro, aprobación y cancelación de facturas.","API keys por farmacia, rate limiting y controles de acceso."],stack:["Node.js","MySQL","Docker","REST"]},
{title:"CRM administrativo — Abbott",icon:"▤",type:"professional",label:"LOYMARK · BACKEND",desc:"CRM administrativo para operaciones de call center en Costa Rica y México.",features:["Gestión de pacientes, transacciones, cupones y farmacias.","Flujos multicountry con reglas de puntos, promociones y devoluciones.","Investigación de actividad sospechosa y reportes operativos."],stack:["Node.js","MySQL"]},
{title:"Fewebcr — Facturación",icon:"≡",type:"professional",label:"PROYECTO PROFESIONAL · FULL STACK",desc:"Sistema de facturación electrónica y gestión empresarial integrado con Hacienda de Costa Rica.",features:["Ventas, compras, inventarios, POS y documentos electrónicos.","Reintentos mediante jobs y registro de procesos.","Recepción automática de facturas mediante Gmail/IMAP."],stack:["Node.js","MySQL","Angular","REST"]},
{title:"Tienda de videojuegos",icon:"◇",type:"personal",label:"PROYECTO PERSONAL · FULL STACK",desc:"Tienda de videojuegos basada en una API GraphQL y un cliente Angular.",features:["Autenticación JWT y bcrypt, validación y límites de profundidad de consultas.","Integración de pagos con Stripe.","Frontend con módulos públicos y administrativos."],stack:["Node.js","TypeScript","GraphQL","Apollo","MySQL","Angular","Stripe"],links:[["Backend","https://github.com/nrv23/backend-tienda-videojuegos-meang"],["Frontend","https://github.com/nrv23/frontend-tienda-videojuegos-mean"]]},
{title:"Laboratorios de Node.js",icon:"⌁",type:"personal",label:"LABORATORIO TÉCNICO",desc:"Experimentos prácticos para estudiar networking, streaming y concurrencia.",features:["Sockets TCP, framing binario y multiplexación.","HTTP Range Requests, streams y backpressure.","Comunicación worker/cluster e IPC."],stack:["Node.js","TCP","Flujos de datos","IPC"],links:[["GitHub","https://github.com/nrv23"]]}
];
const grid=document.getElementById("project-grid");
for(const p of projects){const card=document.createElement("article");card.className="project";card.dataset.type=p.type;card.innerHTML='<div class="project-top"><div class="project-icon" aria-hidden="true">'+p.icon+'</div><span class="project-type">'+p.label+'</span></div><h3>'+p.title+'</h3><p class="project-desc">'+p.desc+'</p><ul>'+p.features.map(f=>'<li>'+f+'</li>').join('')+'</ul><div class="tags">'+p.stack.map(s=>'<span>'+s+'</span>').join('')+'</div>'+(p.links?'<div class="social">'+p.links.map(l=>'<a class="project-link" href="'+l[1]+'" target="_blank" rel="noopener noreferrer">'+l[0]+'</a>').join('')+'</div>':'');grid.append(card)}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn))});document.querySelectorAll(".project").forEach(c=>c.hidden=btn.dataset.filter!=="all"&&c.dataset.type!==btn.dataset.filter)}));
const menu=document.querySelector(".menu"),nav=document.getElementById("navlinks");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰"}));
const mini=document.getElementById("mini-board");for(let r=0;r<8;r++)for(let c=0;c<8;c++){const cell=document.createElement("div");if((r+c)%2){cell.className="dark";if(r<3||r>4){const p=document.createElement("span");p.className="token"+(r<3?" cpu":"");cell.append(p)}}mini.append(cell)}
const play=document.getElementById("play"),area=document.getElementById("game-area"),frame=document.getElementById("game-frame"),close=document.getElementById("close-game");play.addEventListener("click",()=>{if(area.hidden){if(!runnerArea.hidden)hideRunner(false);frame.setAttribute("src","damas.html?v=8&lang="+language);area.hidden=false;play.textContent=t("Juego abierto");area.scrollIntoView({behavior:"smooth",block:"start"});close.focus({preventScroll:true})}else{area.scrollIntoView({behavior:"smooth",block:"start"})}});close.addEventListener("click",()=>{frame.removeAttribute("src");area.hidden=true;play.textContent=t("Jugar damas");play.focus()});
// The two games share the laboratory; unload the inactive iframe to stop audio and animation.
const runnerPlay=document.getElementById("play-runner"),runnerArea=document.getElementById("runner-area"),runnerFrame=document.getElementById("runner-frame"),runnerClose=document.getElementById("close-runner");
function hideRunner(focus=true){runnerFrame.removeAttribute("src");runnerArea.hidden=true;runnerPlay.textContent=t("Jugar Byte Runner");if(focus)runnerPlay.focus()}
runnerPlay.addEventListener("click",()=>{if(runnerArea.hidden){if(!area.hidden){frame.removeAttribute("src");area.hidden=true;play.textContent=t("Jugar damas")}runnerFrame.setAttribute("src","byte-runner.html?v=10&lang="+language);runnerArea.hidden=false;runnerPlay.textContent=t("Juego abierto");runnerClose.focus({preventScroll:true})}runnerArea.scrollIntoView({behavior:"smooth",block:"start"})});
runnerClose.addEventListener("click",()=>hideRunner());
runnerFrame.addEventListener("load",()=>{if(!runnerArea.hidden)runnerFrame.contentWindow.postMessage({type:"portfolio-language",lang:language},location.origin)});
window.addEventListener("message",event=>{if(event.origin!==location.origin||event.source!==runnerFrame.contentWindow||event.data?.type!=="runner-height"||runnerArea.hidden)return;const height=Number(event.data.height);if(Number.isFinite(height)&&height>0&&height<1400)runnerFrame.style.height=Math.ceil(height+4)+"px"});
if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("js");const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.07});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el))}
const themeButton=document.getElementById("theme-toggle");function applyTheme(theme){const light=theme==="light";document.documentElement.dataset.theme=light?"light":"dark";themeButton.setAttribute("aria-pressed",String(light));themeButton.setAttribute("aria-label",t(light?"Activar tema oscuro":"Activar tema claro"));themeButton.querySelector("span").textContent=light?"☾":"☀";themeButton.querySelector(".theme-text").textContent=t(light?"Oscuro":"Claro");document.querySelector('meta[name="theme-color"]').content=light?"#f6f7f3":"#101619"}applyTheme(document.documentElement.dataset.theme);themeButton.addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="light"?"dark":"light";applyTheme(next);try{localStorage.setItem("nr-theme",next)}catch(e){}});

// Localized 3D tilt; events are coalesced into a single animation frame and no animation runs at rest.
const tiltMedia=matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
document.querySelectorAll(".tech-tile").forEach(tile=>{
 const face=tile.querySelector(".tech-face");let raf=0,px=0,py=0,rect=null;
 const reset=()=>{if(raf)cancelAnimationFrame(raf);raf=0;tile.classList.remove("is-tilting");face.style.removeProperty("--rx");face.style.removeProperty("--ry");face.style.removeProperty("--mx");face.style.removeProperty("--my");rect=null};
 tile.addEventListener("pointerenter",e=>{if(!tiltMedia.matches||e.pointerType==="touch")return;rect=tile.getBoundingClientRect();tile.classList.add("is-tilting")});
 tile.addEventListener("pointermove",e=>{if(!tiltMedia.matches||e.pointerType==="touch")return;rect=tile.getBoundingClientRect();px=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));py=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height));if(!raf)raf=requestAnimationFrame(()=>{raf=0;face.style.setProperty("--rx",((.5-py)*23).toFixed(2)+"deg");face.style.setProperty("--ry",((px-.5)*23).toFixed(2)+"deg");face.style.setProperty("--mx",(px*100).toFixed(1)+"%");face.style.setProperty("--my",(py*100).toFixed(1)+"%")})});
 tile.addEventListener("pointerleave",reset);tile.addEventListener("pointercancel",reset);tiltMedia.addEventListener?.("change",reset);
});

// Translate text nodes and accessible labels without rebuilding the cards or changing the active project filter.
const langButton=document.getElementById("language-toggle");
const translatedNodes=[];
const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walk.nextNode()){
 const n=walk.currentNode, raw=n.nodeValue, key=raw.trim().replace(/\s+/g," ");
 if(hasTranslation(key)&&!n.parentElement.closest("#play,#play-runner,#theme-toggle,#language-toggle,#contact-submit-text,#contact-status,script,style")) translatedNodes.push({n,raw,key});
}
const translatedAttrs=[];
document.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach(el=>{
 for(const attr of ["aria-label","title","placeholder","alt"]){const value=el.getAttribute(attr);if(value&&hasTranslation(value)&&el!==themeButton&&el!==menu)translatedAttrs.push({el,attr,value})}
});
function applyLanguage(lang){
 language=lang==="en"?"en":"es";document.documentElement.lang=language;
 document.title="Nataniel Rodríguez Venegas — "+t("Desarrollador Full Stack");
 for(const {n,raw,key} of translatedNodes)n.nodeValue=language==="en"?raw.replace(raw.trim(),()=>english[key]):raw;
 for(const {el,attr,value} of translatedAttrs)el.setAttribute(attr,t(value));
 langButton.textContent=language==="es"?"ES / EN":"EN / ES";
 langButton.setAttribute("aria-label",language==="es"?"Cambiar a inglés":"Switch to Spanish");
 menu.setAttribute("aria-label",t(nav.classList.contains("open")?"Cerrar navegación":"Abrir navegación"));
 applyTheme(document.documentElement.dataset.theme);
 play.textContent=t(area.hidden?"Jugar damas":"Juego abierto");
 runnerPlay.textContent=t(runnerArea.hidden?"Jugar Byte Runner":"Juego abierto");
 if(!runnerArea.hidden&&runnerFrame.contentWindow)runnerFrame.contentWindow.postMessage({type:"portfolio-language",lang:language},location.origin);
 document.querySelector('meta[name="description"]').content=language==="en"?"Nataniel Rodríguez Venegas, backend-focused Full Stack Developer. Projects, experience and technology stack.":"Nataniel Rodríguez Venegas, desarrollador Full Stack con enfoque backend. Proyectos, experiencia y tecnologías.";
 syncGameLanguage();
 try{localStorage.setItem("nr-language",language)}catch(e){}
}
function syncGameLanguage(){if(!area.hidden&&frame.contentWindow)frame.contentWindow.postMessage({type:"portfolio-language",lang:language},location.origin)}
frame.addEventListener("load",syncGameLanguage);
langButton.addEventListener("click",()=>applyLanguage(language==="es"?"en":"es"));
menu.addEventListener("click",()=>menu.setAttribute("aria-label",t(nav.classList.contains("open")?"Cerrar navegación":"Abrir navegación")));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.setAttribute("aria-label",t("Abrir navegación"))));
applyLanguage(language);
window.addEventListener("message",event=>{
 if(event.origin!==location.origin||event.source!==frame.contentWindow||event.data?.type!=="checkers-height"||area.hidden)return;
 const height=Number(event.data.height);
 if(Number.isFinite(height)&&height>0&&height<1400)frame.style.height=Math.ceil(height+4)+"px";
});

// Contact form: browser-to-Formspree, with no credentials in the client.
const contactForm=document.getElementById("contact-form");
const contactSubmit=document.getElementById("contact-submit");
const contactSubmitText=document.getElementById("contact-submit-text");
const contactStatus=document.getElementById("contact-status");
let contactBusy=false,contactStatusKey="",contactStatusKind="";
function renderContactStatus(){
 contactSubmit.disabled=contactBusy;
 contactSubmitText.textContent=t(contactBusy?"Enviando mensaje...":"Enviar mensaje");
 contactForm.setAttribute("aria-busy",String(contactBusy));
 contactStatus.hidden=!contactStatusKey;
 contactStatus.dataset.kind=contactStatusKind;
 contactStatus.textContent=contactStatusKey?t(contactStatusKey):"";
}
// Localize native form validation as well as server response messages.
const contactInputs=[...contactForm.querySelectorAll("[required]")];
function localizeValidation(field){
 field.setCustomValidity("");
 if(field.validity.valueMissing)field.setCustomValidity(t("Completa este campo."));
 else if(field.validity.typeMismatch&&field.type==="email")field.setCustomValidity(t("Introduce un correo electrónico válido."));
}
for(const field of contactInputs){
 field.addEventListener("input",()=>field.setCustomValidity(""));
 field.addEventListener("invalid",()=>localizeValidation(field));
}
langButton.addEventListener("click",()=>{
 renderContactStatus();
 for(const field of contactInputs)if(field.validity.customError)localizeValidation(field);
});
contactForm.addEventListener("input",()=>{if(!contactBusy&&contactStatusKey){contactStatusKey="";contactStatusKind="";renderContactStatus()}});
contactForm.addEventListener("submit",async event=>{
 event.preventDefault();
 if(contactBusy||!contactForm.reportValidity())return;
 const data=new FormData(contactForm);
 if(String(data.get("_gotcha")||"").trim())return;
 for(const key of ["name","email","subject","message"]){
   const value=String(data.get(key)||"").trim();
   if(!value){contactStatusKey="No se pudo enviar el mensaje. Revisa los datos o inténtalo más tarde.";contactStatusKind="error";renderContactStatus();return}
   data.set(key,value);
 }
 contactBusy=true;contactStatusKey="";contactStatusKind="";renderContactStatus();
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),20000);
 try{
   const response=await fetch(contactForm.action,{method:"POST",body:data,headers:{Accept:"application/json"},signal:controller.signal});
   if(response.ok){contactForm.reset();contactStatusKey="¡Mensaje enviado! Gracias por contactarme.";contactStatusKind="success"}
   else{contactStatusKey=response.status===429?"Se alcanzó el límite de envíos. Inténtalo más tarde o usa el correo directo.":"No se pudo enviar el mensaje. Revisa los datos o inténtalo más tarde.";contactStatusKind="error"}
 }catch(error){contactStatusKey="No pudimos confirmar el envío. Revisa tu conexión antes de volver a intentarlo.";contactStatusKind="error"}
 finally{clearTimeout(timeout);contactBusy=false;renderContactStatus()}
});
renderContactStatus();
