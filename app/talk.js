// Talk: the therapist picks or types a line, the patient sees and hears it, and can tap an answer that reads back in English.
const bodyShape='M86 52 L85 61 Q77 65 65 67 Q53 71 51 87 L48 110 L42 139 L36 155 Q31 164 35 174 Q39 182 44 173 L49 159 L56 145 L64 118 L69 96 L72 122 Q68 135 64 151 Q61 169 65 193 L68 217 L66 239 L67 265 L62 275 Q59 282 69 284 L80 284 Q88 283 87 274 L86 247 L91 220 L94 178 Q95 174 96 178 L99 220 L104 247 L103 274 Q102 283 110 284 L121 284 Q131 282 128 275 L123 265 L124 239 L122 217 L125 193 Q129 169 126 151 Q122 135 118 122 L121 96 L126 118 L134 145 L141 159 L146 173 Q151 182 155 174 Q159 164 154 155 L148 139 L142 110 L139 87 Q137 71 125 67 Q113 65 105 61 L104 52 Z'

// Translates typed words with the browser's own translator, where it has one. Words stay on the device.
function useTranslation(words,from,to){
 const [result,set]=useState({state:'idle',text:''}),[attempt,again]=useState(0)
 useEffect(()=>{
  if(!words)return set({state:'idle',text:''})
  if(from===to)return set({state:'done',text:words})
  let live=true
  set({state:'working',text:''})
  // A model download can stall: say so after 12 seconds, but still show a late result.
  const timer=setTimeout(()=>{if(live)set({state:'failed',text:''})},12000)
  ;(async()=>{
   try{
    const engine=await window.Translator.create({sourceLanguage:codes[from],targetLanguage:codes[to]}),text=await engine.translate(words)
    engine.destroy()
    if(live)set({state:'done',text})
   }catch{if(live)set({state:'failed',text:''})}
   clearTimeout(timer)
  })()
  return ()=>{live=false;clearTimeout(timer)}
 },[words,from,to,attempt])
 return {...result,retry:()=>again(attempt+1)}
}

function BodyMap({i,picked,toggle}){
 const [view,turn]=useState('front')
 return h('div',{className:'where'},h('div',{className:'bodymap'},h('div',{className:'switch'},button(t('front',i),()=>turn('front'),{pressed:view==='front'}),button(t('rear',i),()=>turn('back'),{pressed:view==='back'})),
   h('div',{className:'figure',dir:'ltr'},h('svg',{viewBox:'0 0 190 300','aria-hidden':true},h('ellipse',{cx:95,cy:32,rx:16,ry:21}),h('path',{d:bodyShape}),h('path',{className:'detail',d:view==='front'?'M75 81Q95 92 115 81M95 88V136M75 144Q95 151 115 144M71 218Q78 224 86 218M104 218Q112 224 119 218':'M95 62V140M73 84Q82 100 90 92M117 84Q108 100 100 92M75 150Q85 162 95 152Q105 162 115 150'})),
    dots[view].map(([area,x,y,side])=>{const key=side?area+'-'+side:area,on=picked.includes(key);return h('button',{type:'button',key,title:region(key,i),'aria-label':region(key,i),'aria-pressed':on,style:{left:x/1.9+'%',top:y/3+'%'},onClick:()=>toggle(key)},h('span',null,on&&icon(icons.ui.check,20)))}))),
  h('details',{open:innerWidth>900},h('summary',null,t('fromList',i)),h('div',{className:'arealist'},regions.map(key=>h(React.Fragment,{key},button(region(key,i),()=>toggle(key),{pressed:picked.includes(key)}))))))
}
function painScale(i,value,set){
 return h('div',{className:'scale',role:'group','aria-label':t('pain',i)},
  h('div',{dir:'ltr'},Array.from({length:11},(_,n)=>h('button',{type:'button',key:n,'aria-pressed':value===n,'aria-label':t('pain',i)+' '+n,style:{'--heat':n*10+'%'},onClick:()=>set(n)},n))),
  h('p',{dir:'ltr'},h('span',inLanguage(i),'0 · '+t('noPain',i)),h('span',inLanguage(i),'10 · '+t('worst',i))))
}
// The patient's own words, typed or spoken.
// On a claude.ai page the browser's microphone is blocked, so dictation comes from the page instead.
let claudeMic=null,micOn=false,heard=null
const getMic=()=>claudeMic??=capability('dictation').then(d=>{d?.onFinal(({text})=>heard?.(text));d?.onState(({state})=>{micOn=state==='listening'});return d})
function OwnWords({i,value,set}){
 const box=useRef(null),[mic,setMic]=useState(null)
 useEffect(()=>{getMic().then(setMic);return ()=>{heard=null;if(micOn)getMic().then(d=>d?.stop().catch(()=>{}))}},[])
 heard=words=>set(old=>((old||'')+' '+words).trim().slice(0,500))
 function dictate(){
  if(mic){
   if(micOn)return mic.stop().catch(()=>{})
   return mic.start().then(()=>notify(t('listening',i)),()=>notify(t('noDictation',i)))
  }
  const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
  if(!Speech)return notify(t('noDictation',i))
  const mic=new Speech()
  mic.lang=voices[i]
  mic.onresult=e=>set(old=>((old||'')+' '+e.results[0][0].transcript).trim().slice(0,500))
  mic.onerror=()=>notify(t('noDictation',i))
  mic.start()
  notify(t('listening',i))
 }
 return h('div',{className:'own'},h('div',null,h('label',{htmlFor:'own'},t('words',i)),button(t('dictate',i),dictate,{glyph:'mic'})),h('textarea',{id:'own',ref:box,dir:'auto',value:value||'',maxLength:500,onChange:e=>set(e.target.value)}))
}
function choiceList(group,i,value=[],set){
 const single=oneAnswer.includes(group)
 return h('div',{className:'choices '+group},options[group].map((item,n)=>h('button',{type:'button',key:n,'aria-pressed':value.includes(n),onClick:()=>set((old=[])=>single?(old.includes(n)?[]:[n]):flip(old,n))},icon(icons[group]?.[n],28),h('span',null,tr(item,i)))))
}

// What the patient sees. line: the wording in five languages, or {typed} for the therapist's own words.
function ShowCard({line,i,close,next,language}){
 const typed=line.typed,made=useTranslation(typed||'',0,i),words=typed?made.text:line[i],asked=typed?['yesNo','words']:replies[line[0]]||[]
 const [answers,setAnswers]=useState({}),own=useTranslation(useSettled(answers.words),i,0),title=useRef(null)
 useEffect(()=>{if(words&&settings.autoSpeak)speak(words,i,true)},[words])
 useEffect(()=>{title.current?.focus({preventScroll:true});return ()=>window.speechSynthesis?.cancel()},[])
 const put=kind=>v=>setAnswers(old=>({...old,[kind]:typeof v==='function'?v(old[kind]):v}))
 const read=asked.map(kind=>{
  const v=answers[kind]
  return kind==='body'?(v||[]).map(key=>region(key)).join(', '):kind==='scale'?v!=null&&'Pain '+v+'/10':kind==='language'?v!=null&&englishNames[v]
   :kind==='words'?v&&(own.state==='done'?'“'+own.text+'”'+(i>0?' (machine translation)':''):own.state==='failed'?'“'+v+'” (no translation here, ask an interpreter)':'Translating…')
   :(v||[]).map(n=>tr(options[kind][n])).join(', ')
 }).filter(Boolean)
 const form={
  body:()=>h(BodyMap,{i,picked:answers.body||[],toggle:key=>put('body')(old=>flip(old,key))}),
  scale:()=>painScale(i,answers.scale,put('scale')),
  language:()=>h('div',{className:'choices'},names.map((name,n)=>h('button',{type:'button',key:n,...inLanguage(n),'aria-pressed':answers.language===n,onClick:()=>{put('language')(n);language(n)}},h('span',null,name)))),
  words:()=>h(OwnWords,{i,value:answers.words,set:put('words')}),
 }
 return dialog(typed||line[0],close,'show',
  h('header',null,h('p',null,typed||line[0]),button('Close',close,{glyph:'close'})),
  h('div',{className:'big',...inLanguage(i)},h('h2',{ref:title,tabIndex:-1},words||t(made.state==='failed'?'noTranslation':'translating',i)),
   words?h('button',{type:'button',className:'main','aria-label':t('listen',i),onClick:()=>speak(words,i)},icon(icons.ui.sound,30)):made.state==='failed'&&button('Try again',made.retry),
   typed&&i>0&&words&&h('small',null,t('machine',i))),
  asked.length>0&&h('div',{className:'reply',...inLanguage(i)},h('h3',null,t('answer',i)),asked.map(kind=>h('div',{key:kind},form[kind]?form[kind]():choiceList(kind,i,answers[kind],put(kind))))),
  h('footer',null,h('p',{role:'status'},read.length?h(React.Fragment,null,h('small',null,'Patient answered'),h('b',null,read.join(' · '))):h('small',null,asked.length?'The answer appears here in English. It is not saved.':'Show the patient this screen.')),next&&button('Next phrase',next,{look:'main'})))
}
// Waits for a pause in typing, so each keystroke is not translated.
function useSettled(value=''){
 const [settled,set]=useState('')
 useEffect(()=>{const timer=setTimeout(()=>set(value.trim()),700);return ()=>clearTimeout(timer)},[value])
 return settled
}

function Talk({i,language}){
 const [topic,open]=useState(topics[0][0]),[search,find]=useState(''),[line,show]=useState(null),asked=search.trim()
 const simple=s=>s.toLowerCase().replace(/[’']/g,''),words=simple(asked).split(/\s+/)
 const lines=asked?topics.flatMap(g=>g[1]).filter(x=>words.every(w=>simple(x[0]).includes(w)||simple(x[i]).includes(w))):topics.find(g=>g[0]===topic)[1]
 const at=lines.indexOf(line)
 const group=(label,list)=>h('div',{role:'group','aria-label':label},h('h2',null,label),list.map(([name])=>h('button',{type:'button',key:name,'aria-current':!asked&&name===topic?'true':undefined,onClick:()=>{find('');open(name)}},h('span',null,name))))
 return h('div',{className:'talk'},
  h('form',{className:'finder',onSubmit:e=>{e.preventDefault();if(asked)show({typed:asked})}},h('input',{type:'search',placeholder:'Find or type a phrase','aria-label':'Find or type a phrase',value:search,maxLength:500,onChange:e=>find(e.target.value)}),
   button('Translate',()=>show({typed:asked}),{look:'main',disabled:!asked})),
  h('nav',{className:'topics','aria-label':'Topics'},group('Conversation',phrases),group('Correct their form',cues)),
  h('section',null,h('h1',null,asked?(lines.length?'Ready-made phrases':'No ready-made phrase'):topic),
   asked&&h('p',{className:'hint'},lines.length?'These are more reliable than a machine translation. Tap Translate to use your own words.':'Tap Translate to use your own words. Machine translations can be wrong, so keep it short and simple.'),
   sayings(lines,i,show)),
  line&&h(ShowCard,{key:line.typed||line[0],line,i,language,close:()=>show(null),next:at>=0&&at<lines.length-1?()=>show(lines[at+1]):null}))
}