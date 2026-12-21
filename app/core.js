// Languages, body areas and links. No screens here. Nothing a patient answers is stored or sent.
const h=React.createElement,{useState,useEffect,useRef}=React
// i is a language: 0 English, 1 Spanish, 2 Vietnamese, 3 Chinese, 4 Arabic.
const tr=(s,i=0)=>s.split('|')[i]||s.split('|')[0]
const t=(key,i)=>tr(T[key],i)
const inLanguage=i=>({lang:codes[i],dir:i===4?'rtl':'ltr'})
const exercise=id=>exercises.find(e=>e.id===id)

const regions=areas.flatMap(a=>paired.includes(a)?[a+'-right',a+'-left']:[a])
function region(key,i=0){
 const [part,side]=key.split('-'),label=areaNames[i].split('|')[areas.indexOf(part)]||part,right=side==='right'
 if(!side)return label
 if(i===0)return (right?'Right ':'Left ')+label.toLowerCase()
 if(i===1)return label+(right?' derech':' izquierd')+(['hip','knee','wrist'].includes(part)?'a':'o')
 if(i===3)return (right?'右':'左')+label
 return label+' '+(i===2?(right?'phải':'trái'):(right?'يمين':'يسار'))
}

// On a claude.ai page, extra powers (downloads, dictation) come from the page. Elsewhere this gives null.
const onClaude=()=>!!window.claude?.use
const capability=name=>onClaude()?window.claude.use(name).catch(()=>null):Promise.resolve(null)
// The claude.ai page's own address, set in index.html once the page is published.
const pageHome=()=>onClaude()&&document.querySelector('meta[name=pt-bridge-home]')?.content
// A handout link holds a language and exercise names, nothing about the patient.
// The claude.ai page passes on only a plain #name, so there it reads #handout-es--bridge--chin-tuck.
const handoutLink=(i,ids)=>pageHome()?pageHome()+'#handout-'+codes[i]+'--'+ids.join('--'):location.href.split(/[?#]/)[0]+'?lang='+codes[i]+'&demos='+ids.join(',')
function readHandout(search=location.search,hash=location.hash){
 const m=/^#handout-([a-z]{2})--(.+)$/.exec(hash),q=new URLSearchParams(search)
 const [lang,list]=m?[m[1],m[2].split('--')]:q.has('demos')?[q.get('lang'),q.get('demos').split(',')]:[]
 return list?{i:Math.max(0,codes.indexOf(lang)),ids:[...new Set(list)].filter(exercise)}:null
}
// The therapist's screens: #talk, #demos, #demos/<exercise>.
function readPlace(){const [tab,id]=location.hash.slice(1).split('/');return tab==='demos'?{tab,id:exercise(id)?id:null}:{tab:'talk',id:null}}