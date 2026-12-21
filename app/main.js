// Picks the screen: a handout link opens the patient's page, anything else opens the therapist's Talk and Demos.
// Only the chosen language and the settings are remembered on the device. Answers and typed words are gone once a card is closed.
const languageKey='bridge-patient-language'
class Safe extends React.Component{
 constructor(props){super(props);this.state={failed:false}}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?h('main',{className:'empty'},h('h1',null,'Something went wrong / Algo salió mal'),button('Reload',()=>location.reload(),{look:'main'})):this.props.children}
}
function Therapist({i,setLanguage,change}){
 const [place,setPlace]=useState(readPlace),[picks,setPicks]=useState([]),[tuning,tune]=useState(false),tabs={talk:'Talk',demos:'Demos'}
 function go(tab,id=null,direction=1){
  const hash='#'+tab+(id?'/'+id:'')
  if(hash===location.hash)return
  history.pushState(null,'',hash)
  smooth(()=>setPlace({tab,id}),direction)
 }
 useEffect(()=>{const sync=()=>setPlace(readPlace());window.addEventListener('popstate',sync);return ()=>window.removeEventListener('popstate',sync)},[])
 return h(React.Fragment,null,h('div',{className:'screen'},
   h('header',{className:'top'},h('span',{className:'brand'},icon(icons.ui.pulse,26),h('b',null,'PT Bridge')),
    h('nav',{className:'tabs','aria-label':'Sections'},Object.keys(tabs).map(k=>h('button',{type:'button',key:k,'aria-current':place.tab===k?'page':undefined,onClick:()=>go(k,null,k==='demos'?1:-1)},h('span',null,tabs[k])))),
    h('div',{className:'langs',role:'group','aria-label':'Patient’s language'},[1,2,3,4,0].map(n=>h('button',{type:'button',key:n,...inLanguage(n),title:englishNames[n],'aria-pressed':n===i,onClick:()=>setLanguage(n)},names[n]))),
    h('button',{type:'button',className:'gear','aria-label':'Settings',title:'Settings',onClick:()=>tune(true)},icon(icons.ui.settings,24))),
   h('main',null,place.tab==='talk'?h(Talk,{i,language:setLanguage}):h(Demos,{i,id:place.id,open:(id,by=1)=>go('demos',id,by),picks,setPicks})),
   h('p',{className:'draft'},'Draft wording, translations and demos, not yet reviewed by a therapist or translator. For consent, diagnosis or anything important, use a qualified interpreter.')),
  picks.length>0&&h(PrintSheet,{i,picks}),tuning&&h(Settings,{i,change,close:()=>tune(false)}))
}
function App(){
 const [handout]=useState(readHandout),[i,set]=useState(()=>{let n=-1;try{n=codes.indexOf(localStorage.getItem(languageKey))}catch{}return n<0?1:n})
 const [toast,setToast]=useState(''),timer=useRef(null),[scene,setScene]=useState(null)
 drawn=change=>new Promise(done=>{change();setScene({done})})
 React.useLayoutEffect(()=>{scene?.done()},[scene])
 notify=words=>{clearTimeout(timer.current);setToast(words);timer.current=setTimeout(()=>setToast(''),3500)}
 const setLanguage=n=>{set(n);try{localStorage.setItem(languageKey,codes[n])}catch{}}
 const [,redraw]=useState(settings)
 const change=next=>{settings=next;try{localStorage.setItem(settingsKey,JSON.stringify(next))}catch{}applyLook();redraw(next)}
 return h(React.Fragment,null,handout?h('div',{className:'screen'},h(Patient,{start:handout})):h(Therapist,{i,setLanguage,change}),
  // A popover sits above open dialogs.
  toast&&h('div',{key:toast,className:'toast',role:'status',popover:'manual',ref:node=>{if(node&&!node.matches(':popover-open'))node.showPopover?.()}},toast))
}
ReactDOM.createRoot(document.getElementById('root')).render(h(Safe,null,h(App)))