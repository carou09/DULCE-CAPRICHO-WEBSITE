const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const events=['Bodas','XV años','Baby Shower','Cumpleaños','Infantiles','Caprichitos']
const cakes=['Rosas y perlas','Cupcakes rosas con chocolate','Goku','Rosca Hershey’s','Tentación de fresa','XV gótico']
const alt=['Pastel rosa y blanco con flores y perlas','Cupcakes rosas con fresas y perlas','Pastel naranja y azul de Goku','Rosca con barras de chocolate Hershey’s','Pastel rectangular cubierto de fresas','Pastel negro con fresas y corazones rojos']
const groups=[[0],[5,0],[1],[3,0,2],[2],[4,3,1]]
const form=$('form'),field=n=>form.elements.namedItem(n),steps=all('fieldset')
const track=event=>{(window.dataLayer??=[]).push({event});window.fbq?.('trackCustom',event)}
const url=t=>'https://wa.me/528126168633?text='+encodeURIComponent(t)
const intro='¡Hola, buen día! 🍰 Me gustaría cotizar un pastel, por favor.'
let slide=0,filter=-1,page=0
const icon='<svg aria-hidden="true"><use href="#wa"/></svg>'
all('.chat').forEach(a=>{
 a.insertAdjacentHTML('afterbegin',icon)
 a.href=url(intro)
 a.target='_blank';a.rel='noopener'
 a.onclick=()=>track('whatsapp_click')
})
all('[data-track]').forEach(a=>a.onclick=()=>track(a.dataset.track+'_click'))
$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',$('#menu').classList.toggle('open'))
$('#menu').onclick=()=>{$('#menu').classList.remove('open');$('#toggle').setAttribute('aria-expanded','false')}
function show(i){
 slide=(i+6)%6
 $('#feature img').src=slide+'.webp';$('#feature img').alt=alt[slide]
 $('#feature').ariaLabel='Cotizar '+cakes[slide]
 all('#dots button').forEach((b,j)=>b.setAttribute('aria-pressed',j===slide))
}
function button(parent,html,handler){
 let b=document.createElement('button');b.innerHTML=html;b.onclick=handler;$(parent).append(b);return b
}
cakes.forEach((c,i)=>button('#dots','',()=>show(i)).ariaLabel='Ver '+c)
show(0)
$('#prev').onclick=()=>show(slide-1)
$('#next').onclick=()=>show(slide+1)
$('#feature').onclick=()=>choose(-1,slide)
function choose(e,i){
 field('Evento').value=events[e]||''
 field('Diseño').value=cakes[i]||''
 field('Tipo').value=i===1?'Cupcakes':'Pastel'
 step(0);location.hash='cotizar';$('#cotizar').scrollIntoView()
}
events.forEach((e,i)=>{
 field('Evento').add(new Option(e,e))
 button('#events','<img loading="lazy" alt="" src="'+groups[i][0]+'s.webp">'+e,()=>choose(i,-1)).ariaLabel='Cotizar para '+e
})
field('Evento').add(new Option('Otro','Otro'))
function gallery(i){
 filter=i;$('#cards').replaceChildren()
 all('#filters button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i+1))
 for(const n of groups[i]||[0,3,2,1,5,4]){
 button('#cards','<img loading="lazy" alt="'+alt[n]+'" src="'+n+'s.webp">'+cakes[n]+'<span>Quiero uno parecido →</span>',()=>choose(i,n))
 }
}
;['Todos',...events].forEach((e,i)=>button('#filters',e,()=>gallery(i-1)))
gallery(-1)
const date=field('Fecha'),tel=field('WhatsApp'),photo=$('#photo')
function today(){date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Monterrey'}).format(new Date())}
today()
photo.onchange=()=>{
 const file=photo.files[0]
 URL.revokeObjectURL($('#preview').src)
 $('#preview').hidden=!file
 if(file)$('#preview').src=URL.createObjectURL(file)
 photo.setCustomValidity(file&&!file.type.startsWith('image/')?'Elige una imagen.':'')
}
function step(i){
 page=i;steps.forEach((s,j)=>s.hidden=i!==j)
 $('#step').textContent='Paso '+(i+1)+' de 3 · '+['Tu evento','Tu diseño','Tus datos'][i]
 $('#back').hidden=!i;$('#go').innerHTML=i===2?icon+'Cotizar por WhatsApp':'Continuar →'
 $('#result').replaceChildren()
}
step(0)
$('#back').onclick=()=>{step(page-1);$('#cotizar').scrollIntoView()}
form.onsubmit=e=>{
 e.preventDefault();today()
 tel.setCustomValidity(/^(?:\+?52)?\d{10}$/.test(tel.value.replace(/[ ()-]/g,''))?'':'Escribe los 10 dígitos de tu teléfono, con o sin +52.')
 for(let i=0;i<=page;i++)for(let input of steps[i].elements)if(!input.checkValidity()){if(page!==i)step(i);input.reportValidity();return}
 if(page<2){step(page+1);$('#cotizar').scrollIntoView();return}
 let message=intro+'\n'+[...new FormData(form)].filter(([k,v])=>v.trim()).map(([k,v])=>k+': '+(k==='Fecha'?v.split('-').reverse().join('/'):v.trim())).join('\n')
 if(photo.files.length)message+='\nTe comparto una foto de inspiración en el chat.'
 message+='\n¿Tienen disponibilidad para esa fecha?'
 const a=document.createElement('a');a.href=url(message);a.target='_blank';a.rel='noopener';a.textContent='Abrir WhatsApp de nuevo';a.onclick=()=>track('whatsapp_click')
 $('#result').textContent='Resumen listo. '+(photo.files.length?'Adjunta tu foto en WhatsApp y pulsa Enviar.':'Pulsa Enviar en WhatsApp para completar la solicitud.')+'\n'
 $('#result').append(a);track('cotizacion_submit');a.click()
}
const faq=[
  [
    "¿Con cuánta anticipación debo pedir mi pastel?",
    "Te recomendamos pedirlo con al menos 7 días hábiles de anticipación para asegurar tu fecha. ¿Lo necesitas antes? Escríbenos y revisamos disponibilidad. Los pedidos urgentes requieren cotización previa y pueden tener un costo adicional."
  ],
  [
    "¿Necesito dar un anticipo?",
    "Sí. Una vez que apruebas tu cotización, tu pedido queda apartado con un anticipo del 50%. El monto restante se liquida al momento de recibir tu pastel."
  ],
  [
    "¿Cómo puedo pagar?",
    "Aceptamos efectivo, transferencia bancaria y tarjetas de crédito o débito, para que elijas la opción que te resulte más cómoda."
  ],
  [
    "¿Pueden entregar mi pastel en el evento?",
    "Sí. Compártenos la ubicación exacta de tu evento y te cotizamos el envío junto con tu pastel, para que no te preocupes por el traslado."
  ],
  [
    "¿Puedo cambiar el diseño o la fecha de mi pedido?",
    "Claro, solo avísanos con al menos 7 días de anticipación y revisamos qué ajustes son posibles según el avance de tu pedido. Si el cambio se solicita con menos tiempo o tu pastel ya está en preparación, puede aplicar un costo adicional."
  ],
  [
    "¿Qué pasa si necesito cancelar mi pedido?",
    "Entendemos que los planes pueden cambiar. Si necesitas cancelar, avísanos por WhatsApp lo antes posible. La devolución de tu anticipo dependerá de la anticipación con la que nos avises:\n\n11 días o más antes de tu evento: te devolvemos el 70% de tu anticipo.\n\nDe 10 a 7 días antes de tu evento: te devolvemos el 50% de tu anticipo.\n\nDe 6 a 0 días antes de tu evento: el anticipo no es reembolsable."
  ],
  [
    "¿Pueden replicar una foto de referencia?",
    "¡Nos encanta trabajar con tus ideas! Mándanos la imagen y cuéntanos qué detalles te gustan más. Revisaremos cómo adaptarlos al tamaño y diseño de tu pastel antes de confirmar tu pedido."
  ],
  [
    "¿Tienes otra duda?",
    "Escríbenos por WhatsApp y con gusto te ayudamos a cotizar tu pastel."
  ]
]
for(const [q,a] of faq)$('#faq').insertAdjacentHTML('beforeend','<details><summary>'+q+'</summary><p>'+a+'</p></details>')
const schema=document.createElement('script');schema.type='application/ld+json';schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))});document.head.append(schema)

const help=$('#faq details:last-child p');help.innerHTML=help.textContent.replace('Escríbenos por WhatsApp','<a target="_blank" rel="noopener" href="'+url(intro)+'">Escríbenos por WhatsApp</a>');help.querySelector('a').onclick=()=>track('whatsapp_click')

for(const group of all('.choices')){
 const input=field(group.dataset.field)
 const sync=()=>{
  for(const b of group.children)b.setAttribute('aria-pressed',b.textContent===input.value)
  $('#combo').hidden=!(field('Sabor').value||field('Relleno').value)
 }
 for(const option of input.list.options){
  const b=document.createElement('button')
  b.textContent=option.value
  b.onclick=()=>{
   input.value=input.value===option.value?'':option.value
   $('#result').replaceChildren()
   sync()
  }
  group.append(b)
 }
 input.addEventListener('input',sync)
 sync()
}
$('#combo').onclick=()=>step(0)
