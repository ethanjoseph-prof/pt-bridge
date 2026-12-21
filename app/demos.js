// Demos: every exercise as a video with steps, and a handout the patient can take home.
function Demos({i,id,open,picks,setPicks}){
 const add=x=>button(picks.includes(x)?'In handout':'Add to handout',()=>setPicks(flip(picks,x)),{pressed:picks.includes(x),glyph:picks.includes(x)?'check':'plus',name:(picks.includes(x)?'In handout: ':'Add to handout: ')+exercise(x).names[0]})
 return h('div',{className:'demos'},id?h(Demo,{key:id,i,id,open,add}):h(React.Fragment,null,
   h('h1',null,'Exercise demos'),h('p',{className:'hint'},'Open a demo to show it. Add the ones your patient needs to a handout they can take home.'),
   h('div',{className:'gallery'},exercises.map(e=>h('article',{key:e.id},h('button',{type:'button',className:'thumb',onClick:()=>open(e.id)},h(Pose,{id:e.id,t:1,way:0}),h('strong',inLanguage(i),e.names[i]),i>0&&h('span',null,e.names[0])),add(e.id))))),
  picks.length>0&&h(Handout,{i,picks,clear:()=>setPicks([])}))
}
function Demo({i,id,open,add}){
 const n=exercises.findIndex(e=>e.id===id),turn=by=>open(exercises[(n+by+exercises.length)%exercises.length].id,by),[said,say]=useState(null)
 return h(React.Fragment,null,h('div',{className:'crumb'},button('All demos',()=>open(null,-1),{look:'text',glyph:'back'}),add(id)),
  h('div',{className:'practice'},h('div',{className:'deck'},h('h1',inLanguage(i),exercise(id).names[i]),i>0&&h('p',{className:'hint'},exercise(id).names[0]),h(FlashCard,{key:i,id,i,english:true}),
    h('div',{className:'turns'},button('Previous',()=>turn(-1)),h('span',null,n+1+' of '+exercises.length),button('Next demo',()=>turn(1)))),
   // The line stays on screen next to the video, so it still works when the device has no voice for the language.
   h('section',{className:'coach'},h('h2',null,'Say while they practice'),said&&h('p',{className:'said',role:'status',key:said[0],...inLanguage(i)},said[i]),sayings(cuesFor(id),i,line=>{say(line);if(settings.autoSpeak)speak(line[i],i,true)}))))
}

function Handout({i,picks,clear}){
 const [sending,send]=useState(false),[saver,setSaver]=useState(null)
 // A claude.ai page can't print, so there the handout downloads as a page to open and print.
 useEffect(()=>{capability('downloads').then(setSaver)},[])
 async function print(){
  if(!saver)return window.print()
  try{await saver.save({filename:'Exercise handout.html',data:handoutFile(i)});notify('Saved. Open the file and print it.')}
  catch(e){if(e?.code!=='declined')notify('The handout couldn’t be saved here.')}
 }
 return h(React.Fragment,null,h('div',{className:'handout',role:'region','aria-label':'Handout'},h('b',null,picks.length+(picks.length===1?' demo':' demos')+' · '+englishNames[i]),
   button('Send to phone',()=>send(true),{look:'main',glyph:'phone'}),button(saver?'Download to print':'Print',print,{glyph:'print'}),button('Clear',clear,{look:'clear'})),
  sending&&h(SendHandout,{i,picks,close:()=>send(false)}))
}
function SendHandout({i,picks,close}){
 const link=handoutLink(i,picks)
 let code=null
 if(window.qrcode)try{const qr=qrcode(0,'L');qr.addData(link);qr.make();code=h('img',{alt:'Code for the handout link',src:qr.createDataURL(4,16)})}catch{}
 async function copy(){try{await navigator.clipboard.writeText(link);notify(t('copied'))}catch{document.querySelector('dialog textarea').select()}}
 return dialog('Send to phone',close,'',h('header',null,h('h2',null,'Send to phone'),button('Close',close,{look:'text'})),
  h('p',null,'Scan with the patient’s phone. It opens these demos in '+englishNames[i]+'. The link holds no patient details.'),code,
  onClaude()?h('p',{className:'warn'},'Only people you share this page with can open the link. To give it to a patient, share the page with a public link on claude.ai first.')
   :(location.protocol=='file:'||['localhost','127.0.0.1'].includes(location.hostname))&&h('p',{className:'warn'},'This copy is only on this computer, so a phone can’t open it yet. The app has to be put online first. Printing works now.'),
  h('textarea',{readOnly:true,value:link,'aria-label':'Handout link',onFocus:e=>e.target.select()}),
  h('div',{className:'controls'},button('Copy link',copy,{glyph:'copy',look:'main'}),navigator.share&&button('Share',()=>navigator.share({url:link}).catch(()=>{}))))
}
// The printed handout as a page of its own, with the app's styles, that prints when opened.
function handoutFile(i){
 const css=[...document.styleSheets].map(s=>{try{return [...s.cssRules].map(r=>r.cssText).join('\n')}catch{return ''}}).join('\n').replace(/<\/style/gi,'<\\/style')
 return '<!doctype html><html lang="'+codes[i]+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Exercise handout</title><style>'+css+
  '\n.sheet{display:block!important;max-width:820px;margin:24px auto;padding:0 16px;font-size:14px}</style><body>'+document.querySelector('.sheet').outerHTML+'<script>addEventListener("load",()=>print())<\/script></body></html>'
}
// Printed handout: the patient's language with English below.
function PrintSheet({i,picks}){
 const both=[...new Set([i,0])],each=body=>both.map(j=>h('div',{key:j,...inLanguage(j)},body(j)))
 return h('div',{className:'sheet'},picks.map(id=>h('section',{key:id},h('h2',null,both.map(j=>exercise(id).names[j]).join(' / ')),
   h('div',{className:'poses'},[0,1].map(n=>h('figure',{key:n},h(Pose,{id,t:n,way:n}),h('figcaption',null,both.map(j=>t(n?'holdPose':'startPose',j)).join(' / '))))),
   each(j=>stepList(id,j)))),each(j=>h('p',null,t('safety',j))),each(j=>h('p',null,t('draft',j))))
}

// What the patient's phone shows when it opens a handout link.
function Patient({start}){
 const [i,setLanguage]=useState(start.i),[id,open]=useState(start.ids[0]),ids=start.ids
 useEffect(()=>{Object.assign(document.documentElement,inLanguage(i));document.title=t('demos',i)},[i])
 return h('div',{className:'patient'},h('header',{className:'top'},h('span',{className:'brand'},icon(icons.ui.pulse,24),h('b',null,'PT Bridge')),
   h('select',{value:i,'aria-label':t('language',i),onChange:e=>setLanguage(+e.target.value)},names.map((name,n)=>h('option',{key:n,value:n},name)))),
  h('main',null,!id?h('h1',null,t('badLink',i)):h(React.Fragment,null,h('h1',null,ids.length>1?t('demos',i):exercise(id).names[i]),
   ids.length>1&&h('nav',{className:'programme','aria-label':t('demos',i)},ids.map(x=>h('button',{type:'button',key:x,'aria-current':x===id?'true':undefined,onClick:()=>smooth(()=>open(x),ids.indexOf(x)-ids.indexOf(id))},exercise(x).names[i]))),
   h(FlashCard,{key:id+i,id,i}),h('p',{className:'warn'},t('safety',i)),h('p',{className:'hint'},t('gentle',i)))),
  h('p',{className:'draft'},t('draft',i)))
}