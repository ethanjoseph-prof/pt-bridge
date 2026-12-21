// Pieces used by more than one screen.
let notify=()=>{}
// Makes a change and resolves once it is on screen. App replaces this.
let drawn=async change=>change()
// Changes screen with a short slide. direction: 1 forward, -1 back, 0 fade. Respects the motion setting.
function smooth(change,direction=0){
 if(!document.startViewTransition||stillness()||document.hidden){change();window.scrollTo(0,0);return}
 document.documentElement.dataset.move=direction>0?'next':direction<0?'back':'fade'
 let begun=false
 const run=document.startViewTransition(async()=>{begun=true;await drawn(change);window.scrollTo(0,0)})
 // If the screen is too busy to start the slide, make the change without it.
 setTimeout(()=>{if(!begun)run.skipTransition()},250)
 // A newer change can cut a transition short. The change itself has still been made.
 for(const promise of [run.ready,run.finished])promise.catch(()=>{})
}

const icons={
 feel:['M13 2 5 14h6l-1 8 9-13h-6z','M2 9q2.5-4 5 0t5 0 5 0 5 0M2 16q2.5-4 5 0t5 0 5 0 5 0','M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M6 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0','M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4','M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3','M2 8h17v8H2zM22 11v2M5 11v2'],
 activity:['M12 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M12 8l-2 6 4 3v5M10 14l-3 8M12 8l3 4h3M12 8l-4 2-1 3','M3 20h5v-5h5v-5h5V5h3','M7 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M8 8v7h7v7M4 10v12M8 11h6','M10.500 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M12 7v8M7 12l5-4 5 4M9 22l3-7 3 7','M4 12h16v9H4zM12 9V2M8 6l4-4 4 4','M9 7a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M11 11v6M11 11l7-9M11 11l-5 4M8 22l3-5 3 5','M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z'],
 progress:['M8 13q4 6 8 0','M8 14q4 3 8 0','M8 15h8','M8 16q4-4 8 0','M10 9.500a2 2 0 1 1 2.500 2.500v2M12.500 17v.1'].map((mouth,i)=>'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0'+(i<4?'M9 9v.5M15 9v.5':'')+mouth),
 ui:{close:'M5 5l14 14M19 5 5 19',back:'M15 5l-7 7 7 7',pulse:'M2 12h5l3-8 4 16 3-8h5',sound:'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 6q6 6 0 12',mic:'M9 4a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4',check:'M4 12l5 6L20 5',plus:'M12 4v16M4 12h16',phone:'M7 2h10v20H7zM11 18h2',print:'M6 9V3h12v6M6 18H3V9h18v9h-3M7 14h10v7H7z',play:'M7 4l13 8-13 8z',pause:'M8 4v16M16 4v16',copy:'M9 9h12v12H9zM5 15H3V3h12v2',grow:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',list:'M9 6h12M9 12h12M9 18h12M4 6v.1M4 12v.1M4 18v.1',settings:'M4 6h9M17 6h3M15 4v4M4 12h3M11 12h9M9 10v4M4 18h11M19 18h1M17 16v4'},
}
const icon=(path,size=22)=>path&&h('svg',{className:'icon',width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:path}))

function button(label,onClick,{look='',glyph,pressed,disabled,name}={}){
 return h('button',{type:'button',className:look,onClick,disabled,'aria-pressed':pressed,'aria-label':name},glyph&&icon(icons.ui[glyph],20),h('span',null,label))
}
const flip=(list=[],n)=>list.includes(n)?list.filter(x=>x!==n):[...list,n]

// Plays the words in the chosen voice and speed, or says that this device has no voice for the language. Returns false when it already knows there is none.
function speak(words,i,quiet){
 const synth=window.speechSynthesis,none=()=>{if(!quiet)notify(t('noAudio')+' · '+englishNames[i]);return false}
 if(!synth)return none()
 const known=synth.getVoices(),{voice}=chooseVoice(i)
 if(known.length&&!voice)return none()
 synth.cancel()
 const line=new SpeechSynthesisUtterance(words)
 line.lang=voices[i]
 if(voice)line.voice=voice
 line.rate=settings.rate
 line.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))none()}
 synth.speak(line)
 return true
}
const listen=(words,i)=>h('button',{type:'button',className:'listen',onClick:()=>speak(words,i),'aria-label':t('listen',i)+': '+words},icon(icons.ui.sound,22))
// The therapist's lines: English above, the patient's language below.
const sayings=(lines,i,onPick)=>h('div',{className:'phrases'},lines.map(line=>h('button',{type:'button',key:line[0],onClick:()=>onPick(line)},i>0&&h('span',null,line[0]),h('strong',inLanguage(i),line[i]))))
// ---- Movement drawing ----
// way: 1 moving out, -1 moving back, 0 no arrow.
function Pose({id,t:amount,time=0,way=1}){
 const shapes=figure(id,amount,time);if(way)shapes.push(arrow(id,way))
 return h('svg',{viewBox:viewOf(id).join(' '),className:'pose','aria-hidden':true},shapes.map(({d,fill='none',stroke,w,o},k)=>h('path',{key:k,d,fill,stroke,strokeWidth:w,opacity:o,strokeLinecap:'round',strokeLinejoin:'round'})))
}
// ---- Demo card: the video with the current step on one side, every step on the other ----
const stepNames=['ready','move','holding','returning','avoid']
const stepList=(id,i,extra)=>h('ol',{className:'howto',...inLanguage(i)},guideSteps(id,i).map((words,n)=>h('li',{key:n,className:n===4?'avoid':''},h('b',null,t(stepNames[n],i)),h('p',null,words),extra?.(words,n))))
// english adds the English wording under each step, for the therapist.
function FlashCard({id,i,english}){
 const [back,turn]=useState(false),[at,setAt]=useState(0),[playing,setPlaying]=useState(false),[slow,setSlow]=useState(false),video=useRef(null),steps=guideSteps(id,i),both=english&&i>0
 useEffect(()=>{
  const v=video.current
  if(!v)return
  // Full screen hides the caption and buttons, so subtitles and the browser's own controls take over there.
  const track=v.addTextTrack('captions',names[i],codes[i]),show=()=>{const full=document.fullscreenElement===v;track.mode=full?'showing':'hidden';v.controls=full}
  show()
  steps.forEach((words,n)=>track.addCue(new VTTCue(chapters[n],chapters[n+1]??videoLength,words)))
  document.addEventListener('fullscreenchange',show)
  return ()=>{document.removeEventListener('fullscreenchange',show);track.mode='disabled'}
 },[back])
 useEffect(()=>{if(video.current)video.current.playbackRate=slow?.5:1},[slow,back])
 const jump=n=>{video.current.currentTime=chapters[n];setAt(n)}
 const toggle=()=>{const v=video.current;v.paused?v.play().catch(()=>{}):v.pause()}
 const enlarge=()=>{const v=video.current;v.requestFullscreen?v.requestFullscreen().catch(()=>{}):v.webkitEnterFullscreen?.()}
 return h('section',{className:'flashcard',...inLanguage(i)},
  back?h('div',{className:'face',key:'back'},stepList(id,i,(words,n)=>h(React.Fragment,null,listen(words,i),both&&h('small',inLanguage(0),guideSteps(id,0)[n]))))
  :h('div',{className:'face',key:'front'},
   h('div',{className:'film',dir:'ltr'},h('video',{ref:video,src:'app/videos/'+id+'.mp4#t=0.01',loop:true,muted:true,playsInline:true,preload:'metadata','aria-label':exercise(id).names[i],onClick:()=>{if(!video.current.controls)toggle()},onPlay:()=>setPlaying(true),onPause:()=>setPlaying(false),onTimeUpdate:e=>setAt(chapters.findLastIndex(s=>s<=e.target.currentTime+.02))}),
    h('button',{type:'button',className:'main','aria-label':t(playing?'pause':'play',i),onClick:toggle},icon(icons.ui[playing?'pause':'play'],26)),
    h('button',{type:'button','aria-label':t('fullScreen',i),onClick:enlarge},icon(icons.ui.grow,22))),
   h('div',{className:'jumps'},steps.map((words,n)=>h('button',{type:'button',key:n,'aria-pressed':n===at,'aria-label':n+1+'. '+t(stepNames[n],i),onClick:()=>jump(n)},n+1))),
   h('div',{className:'now'},h('div',null,h('h3',null,t(stepNames[at],i)),listen(steps[at],i)),h('p',null,steps[at]),both&&h('small',inLanguage(0),guideSteps(id,0)[at]))),
  h('div',{className:'under'},button(t(back?'showVideo':'showSteps',i),()=>{setAt(0);turn(!back)},{look:'flip',glyph:back?'play':'list'}),!back&&button(t('slow',i),()=>setSlow(!slow),{pressed:slow})))
}

const dialog=(title,close,look,...children)=>h('dialog',{className:look,ref:node=>{if(node&&!node.open)node.showModal()},onCancel:e=>{e.preventDefault();close()},onClick:e=>{if(e.target===e.currentTarget)close()},'aria-label':title},...children)
