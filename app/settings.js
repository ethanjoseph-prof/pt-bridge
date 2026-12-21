// Settings for this device: look, text size, motion and voice. Saved on this device only, never anything about a patient.
const settingsKey='bridge-settings'
const defaults={theme:'auto',size:'normal',motion:'auto',voice:'any',rate:1,autoSpeak:true,picked:{}}
let settings=(()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(settingsKey))}}catch{return {...defaults}}})()

// Puts the look on the page. Automatic follows the device, or the claude.ai page's own light or dark.
function applyLook(){
 const root=document.documentElement,host=root.dataset.theme
 const dark=settings.theme==='dark'||settings.theme==='auto'&&(host?host==='dark':matchMedia('(prefers-color-scheme:dark)').matches)
 root.dataset.look=dark?'dark':'light'
 root.dataset.size=settings.size
 root.dataset.motion=settings.motion
}
applyLook()
matchMedia('(prefers-color-scheme:dark)').addEventListener?.('change',applyLook)
new MutationObserver(applyLook).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
const stillness=()=>settings.motion==='reduce'||settings.motion==='auto'&&matchMedia('(prefers-reduced-motion:reduce)').matches

// Browsers don't say whether a voice is male or female, so this goes by the voice's name.
const voiceNames={
 female:'female woman zira aria jenny michelle ava emma sonia libby hazel susan catherine linda heera samantha karen moira tessa fiona victoria allison serena kate zoe helena laura elvira sabina dalia paloma monica mónica paulina marisol francisca lupe penelope ximena elena hoaimy linh huihui yaoyao xiaoxiao xiaoyi xiaohan xiaomo xiaoxuan xiaochen hanhan tingting ting-ting meijia mei-jia sinji sin-ji yushu yu-shu lili hiumaan hiugaai hsiaochen hsiaoyu hoda salma zariyah laila amina fatima mariam sana layla reem noura amira',
 male:'male man david mark guy ryan george james ravi richard christopher eric roger steffan alex daniel fred tom aaron arthur gordon oliver rishi pablo raul raúl alvaro álvaro jorge juan diego carlos gonzalo jose josé eduardo alonso namminh an kangkang yunxi yunyang yunjian yunxia yunze limu li-mu danny wanlung naayf hamed shakir maged majed tarik bassel hamdan jamal omar taim rami'
}
const nameSets=Object.fromEntries(Object.entries(voiceNames).map(([k,v])=>[k,new Set(v.split(' '))]))
function voiceKind(v){
 const words=v.name.toLowerCase().split(/[^\p{L}-]+/u)
 if(words.includes('male')&&!words.includes('female'))return 'male'
 if(words.includes('female'))return 'female'
 const named=words.find(w=>nameSets.female.has(w)||nameSets.male.has(w))
 if(named&&!['microsoft','google','apple'].includes(named))return nameSets.female.has(named)?'female':'male'
 // Google's voices without a stated kind are female.
 return /^google/i.test(v.name)?'female':''
}
const voicesFor=i=>(window.speechSynthesis?.getVoices()||[]).filter(v=>v.lang.toLowerCase().replace('_','-').startsWith(codes[i]))
// The voice to use: the one picked for this language, else the first of the wanted kind, preferring the app's own region.
function chooseVoice(i){
 const all=voicesFor(i)
 const picked=all.find(v=>v.voiceURI===settings.picked[codes[i]])
 if(picked)return {voice:picked,kept:true}
 const region=v=>v.lang.replace('_','-').toLowerCase()===voices[i].toLowerCase()?0:1
 const ranked=[...all].sort((a,b)=>region(a)-region(b)||(b.localService?0:1)-(a.localService?0:1))
 const kind=settings.voice==='any'?ranked:ranked.filter(v=>voiceKind(v)===settings.voice)
 return {voice:kind[0]||ranked[0]||null,kept:settings.voice==='any'||kind.length>0}
}
// Voices often arrive a moment after the page loads.
function useVoices(){
 const [,tick]=useState(0)
 useEffect(()=>{const synth=window.speechSynthesis;if(!synth)return;const on=()=>tick(n=>n+1);synth.addEventListener?.('voiceschanged',on);return ()=>synth.removeEventListener?.('voiceschanged',on)},[])
}

// A row of choices where one is on.
const segmented=(label,value,choices,pick)=>h('div',{className:'setting'},h('span',{className:'label'},label),
 h('div',{className:'segments',role:'group','aria-label':label},choices.map(([v,text])=>h('button',{type:'button',key:String(v),'aria-pressed':value===v,onClick:()=>pick(v)},text))))

function Settings({i,close,change}){
 useVoices()
 const set=(key,value)=>change({...settings,[key]:value})
 const all=voicesFor(i),{voice,kept}=chooseVoice(i),code=codes[i]
 const describe=v=>v.name.replace(/^(Microsoft|Google|Apple)\s+/,'').replace(/\s+-\s+.*$/,'')+(voiceKind(v)?' · '+voiceKind(v):'')
 const sample=phrases[0][1][0][i]
 return dialog('Settings',close,'settings',h('header',null,h('h2',null,'Settings'),button('Close',close,{look:'text'})),
  h('section',null,h('h3',null,'Look'),
   segmented('Theme',settings.theme,[['auto','Automatic'],['light','Light'],['dark','Dark']],v=>set('theme',v)),
   segmented('Text size',settings.size,[['normal','Normal'],['large','Large'],['larger','Larger']],v=>set('size',v)),
   segmented('Motion',settings.motion,[['auto','Automatic'],['reduce','Less']],v=>set('motion',v))),
  h('section',null,h('h3',null,'Voice'),
   segmented('Voice',settings.voice,[['any','Any'],['female','Female'],['male','Male']],v=>change({...settings,voice:v,picked:{...settings.picked,[code]:undefined}})),
   segmented('Speed',settings.rate,[[.75,'Slower'],[1,'Normal'],[1.2,'Faster']],v=>set('rate',v)),
   h('label',{className:'setting'},h('span',{className:'label'},englishNames[i]+' voice'),
    h('select',{value:settings.picked[code]&&all.some(v=>v.voiceURI===settings.picked[code])?settings.picked[code]:'',disabled:!all.length,
     onChange:e=>set('picked',{...settings.picked,[code]:e.target.value||undefined})},
     h('option',{value:''},all.length?'Automatic'+(voice?' ('+describe(voice)+')':''):'No '+englishNames[i]+' voice on this device'),
     all.map(v=>h('option',{key:v.voiceURI,value:v.voiceURI},describe(v))))),
   !kept&&all.length>0&&h('p',{className:'warn'},'This device has no '+settings.voice+' '+englishNames[i]+' voice, so another one is used.'),
   h('div',{className:'controls'},button('Test voice',()=>speak(sample,i),{glyph:'sound'})),
   h('p',{className:'hint'},'Voices come from this device. Change the patient’s language at the top to set its voice. More voices can be added in the device’s speech settings.')),
  h('section',null,h('h3',null,'Speaking'),
   segmented('Read phrases aloud when tapped',settings.autoSpeak,[[true,'On'],[false,'Off']],v=>set('autoSpeak',v))),
  h('footer',null,h('small',null,'Saved on this device only.'),button('Reset',()=>change({...defaults}),{look:'text'})))
}
