// The person in every exercise drawing. The app draws the shapes as SVG and the demo videos were recorded from the same shapes.
// Bones never change length: hands and feet are placed, then elbows and knees are worked out from them.
// Angles are in degrees on screen: 0 right, 90 down, 180 left, -90 up.
const bone={thigh:50,shin:49,back:56,neck:26.5,upper:37,fore:31}
const tone={skin:'#eeb48e',skinFar:'#cb8d6c',neck:'#dd9f79',hair:'#2a1d24',shirt:'#fff',fold:'#c3cdf1',shirtFar:'#bfcbf3',shorts:'#1a2055',shortsFar:'#121741',shoe:'#fff',shoeFar:'#bfcbf3',sole:'#9fb0ea',work:'#ff6a4d',prop:'#8aa5f7',propFar:'#5f82ef',ink:'#2a1d24'}

// near/far legs: ['on',x,angle] sole or heel resting on the ground; ['swing',thigh,shin,foot] angles; ['tiptoe',x of the ball,heel lift].
// near/far arms: ['to',x,y,hand angle] or ['bend',upper,forearm].
const stand={hip:[208,132.3],torso:-90,neck:-79,head:0,near:['on',208,0],far:['on',215,0],arm:['to',248,126,4],farArm:['to',256,124,4]}
const sit={hip:[170,180],torso:-90,neck:-79,head:0,near:['on',220,0],far:['on',227,0],arm:['to',197,166,18],farArm:['to',205,165,18]}
const lie={hip:[205,217],torso:180,neck:192.5,head:-88,near:['on',303.8,-90],far:['on',306,-90],arm:['to',214,224,4],farArm:['to',216,223,4]}
const knees={...lie,near:['on',254,0],far:['on',261,0]}
const reach={hip:[204.7,136.7],torso:-74.2,neck:-66,head:6,near:['on',178,0],far:['on',186,0],arm:['to',286,93,-84],farArm:['to',287,88,-84]}
// work: the muscle that is shown working. cue: where the arrow sits and where it points.
const moves={
 'chin-tuck':{prop:'chair',from:{...sit,neck:-69,head:2},to:{...sit,neck:-87,head:4},work:'nape',cue:[174,65,180],view:[100,55,152,114]},
 'sit-stand':{prop:'chair',from:{...sit,near:['on',208,0],far:['on',215,0]},to:{...stand,near:['on',208,0],arm:['to',213,142,86],farArm:['to',220,141,84]},swing:{torso:36,hip:[9,7],head:-8,neck:12},work:'quad',cue:[256,150,-90]},
 'knee-extension':{prop:'chair',from:{...sit,near:['swing',2,90,0]},to:{...sit,near:['swing',1,6,-86]},work:'quad',cue:[276,222,-50]},
 'heel-raise':{prop:'counter',from:{...stand,near:['tiptoe',223,0],far:['tiptoe',230,0]},to:{...stand,hip:[213,122.5],near:['tiptoe',223,46],far:['tiptoe',230,46]},work:'calf',cue:[184,214,-90]},
 'ankle-pump':{prop:'mat',from:{...lie,near:['swing',3,3,-98]},to:{...lie,near:['swing',1,.6,-36]},work:'calf',cue:[326,192,55],view:[222,139,133,99.75]},
 'heel-slide':{prop:'mat',from:lie,to:{...lie,near:['on',262,-6]},work:'hamstring',cue:[296,204,180],view:[64,44,280,210]},
 'bridge':{prop:'mat',from:knees,to:{...knees,torso:152,hip:[198.4,190.7]},work:'glute',cue:[190,156,-90],view:[64,44,280,210]},
 'straight-leg':{prop:'mat',from:{...lie,near:['swing',3,3,-90],far:['on',254,0]},to:{...lie,near:['swing',-27,-27,-120],far:['on',254,0]},work:'quad',cue:[322,190,-95],view:[64,44,280,210]},
 'side-leg':{prop:'rail',front:true,from:{lift:0},to:{lift:27},work:'outer',cue:[290,196,-35]},
 'leg-back':{prop:'counter',from:{...stand,near:['swing',88,92,0]},to:{...stand,torso:-87,near:['swing',107,113,22]},work:'glute',cue:[146,212,192]},
 'wall-push':{prop:'wall',from:reach,to:{...reach,hip:[221.5,143.2],torso:-63.4,neck:-58,head:10},work:'triceps',cue:[176,112,0]},
 'biceps-curl':{from:{...stand,fist:true,arm:['bend',93,84],farArm:['bend',91,82]},to:{...stand,fist:true,arm:['bend',92,-52],farArm:['bend',91,82]},work:'biceps',cue:[256,104,-90]},
 'mini-squat':{prop:'counter',from:stand,to:{...stand,hip:[194.5,148],torso:-71,neck:-68,head:3},work:'quad',cue:[154,152,118]},
}

const rad=Math.PI/180
const go=([x,y],deg,far)=>[x+Math.cos(deg*rad)*far,y+Math.sin(deg*rad)*far]
const mix=(a,b,k)=>typeof a==='number'?a+(b-a)*k:Array.isArray(a)?a.map((v,i)=>mix(v,b[i],k)):a&&typeof a==='object'?Object.fromEntries(Object.keys(a).map(key=>[key,mix(a[key],b[key],k)])):a
const num=v=>Math.round(v*100)/100
const at=p=>num(p[0])+' '+num(p[1])
// Muscles start and stop gently: slow, quick, slow.
const glide01=x=>{x=Math.min(1,Math.max(0,x));return x*x*x*(10-15*x+6*x*x)}
// Moves a path drawn around 0,0 to a joint. Paths use absolute M, L, C and Z only.
function place(path,[x,y],deg=0,flipY=1){
 const c=Math.cos(deg*rad),s=Math.sin(deg*rad)
 return path.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g,(_,a,b)=>at([x+a*c-b*flipY*s,y+a*s+b*flipY*c]))
}
const oval=([x,y],rx,ry=rx,turn=0)=>{const a=go([x,y],turn,-rx),b=go([x,y],turn,rx),arc=p=>'A'+num(rx)+' '+num(ry)+' '+num(turn)+' 0 1 '+at(p);return 'M'+at(a)+arc(b)+arc(a)+'Z'}
// Finds the elbow or knee between two ends. side 1 bends forward, -1 backward.
function joint(a,b,first,second,side){
 const reach=(first+second)*.9995,gap=Math.hypot(b[0]-a[0],b[1]-a[1])||.01,d=Math.min(gap,reach),u=[(b[0]-a[0])/gap,(b[1]-a[1])/gap]
 const along=(d*d+first*first-second*second)/(2*d),out=Math.sqrt(Math.max(0,first*first-along*along))*side
 return [a,[a[0]+u[0]*along+u[1]*out,a[1]+u[1]*along-u[0]*out],[a[0]+u[0]*d,a[1]+u[1]*d]]
}
// Limb thickness: [place along the limb 0–2, half width, bulge forward].
const legForm=[[0,11.5,0],[.5,10.2,.6],[.88,7.8,.6],[1,7.5,.7],[1.12,7,0],[1.36,7.7,-1.5],[1.72,5.1,-.5],[2,4.6,0]]
const legFront=legForm.map(([s,r])=>[s,r*.93,0])
const armForm=[[0,7.4,0],[.45,6.3,.5],[.9,5.1,0],[1,5,0],[1.25,5.5,.3],[1.7,4,0],[2,3.5,0]]
function formAt(form,s){
 const k=Math.max(1,form.findIndex(f=>f[0]>=s)),a=form[k-1],b=form[k],u=(1-Math.cos((s-a[0])/(b[0]-a[0])*Math.PI))/2
 return [a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]
}
// Points down the middle of a limb, with the knee or elbow rounded off.
function along([a,b,c],s){
 const soft=.2,line=s<1?mix(a,b,s):mix(b,c,s-1),slope=s<1?[b[0]-a[0],b[1]-a[1]]:[c[0]-b[0],c[1]-b[1]]
 let p=line,v=slope
 if(Math.abs(s-1)<soft){const u=(s-1+soft)/(2*soft),p0=mix(a,b,1-soft),p2=mix(b,c,soft),l=mix(p0,b,u),r=mix(b,p2,u);p=mix(l,r,u);v=[r[0]-l[0],r[1]-l[1]]}
 const size=Math.hypot(...v)||1
 return [p,[v[1]/size,-v[0]/size]]
}
const shift=(p,n,by)=>[p[0]+n[0]*by,p[1]+n[1]*by]
function limb(points,form){
 const dots=[];for(let i=0;i<=24;i++){const s=i/12,[p,n]=along(points,s),[r,out]=formAt(form,s);dots.push([shift(p,n,out),r])}
 let d=''
 for(let i=1;i<dots.length;i++){
  const [p,r]=dots[i-1],[q,o]=dots[i],gap=Math.hypot(q[0]-p[0],q[1]-p[1]);if(gap<=Math.abs(r-o)+.01)continue
  const turn=Math.atan2(q[1]-p[1],q[0]-p[0])/rad,off=Math.acos((r-o)/gap)/rad
  d+='M'+at(go(p,turn-off,r))+'L'+at(go(q,turn-off,o))+'A'+num(o)+' '+num(o)+' 0 '+(off>90?1:0)+' 1 '+at(go(q,turn+off,o))+'L'+at(go(p,turn+off,r))+'A'+num(r)+' '+num(r)+' 0 '+(off<90?1:0)+' 1 '+at(go(p,turn-off,r))+'Z'
 }
 return d
}
// Sleeve or short leg: round at the top, cut straight at the cuff.
function cloth(points,form,end,loose){
 const left=[],right=[];for(let i=0;i<=8;i++){const s=end*i/8,[p,n]=along(points,s),[r,out]=formAt(form,s);left.push(shift(p,n,out+r+loose*(.6+.6*s)));right.unshift(shift(p,n,out-r-loose*(.6+.6*s)))}
 const r=formAt(form,0)[0]+loose*.6
 return 'M'+at(left[0])+left.slice(1).map(p=>'L'+at(p)).join('')+right.map(p=>'L'+at(p)).join('')+'A'+num(r)+' '+num(r)+' 0 0 1 '+at(left[0])+'Z'
}
// Smooth line through points.
function curve(points){
 return 'M'+at(points[0])+points.slice(1).map((p,i)=>{const a=points[Math.max(0,i-1)],b=points[i],c=points[i+2]||p;return 'C'+at([b[0]+(p[0]-a[0])/6,b[1]+(p[1]-a[1])/6])+' '+at([p[0]-(c[0]-b[0])/6,p[1]-(c[1]-b[1])/6])+' '+at(p)}).join('')
}
// A working muscle: a lens shape lying along one bone.
function muscle(a,b,from,to,out,width){
 const size=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/size,-(b[0]-a[0])/size],p=shift(mix(a,b,from),n,out*.75),q=shift(mix(a,b,to),n,out*.75),l=by=>at(shift(mix(a,b,from+(to-from)*.25),n,out+by))+' '+at(shift(mix(a,b,from+(to-from)*.75),n,out+by))
 const r=by=>at(shift(mix(a,b,from+(to-from)*.75),n,out+by))+' '+at(shift(mix(a,b,from+(to-from)*.25),n,out+by))
 return 'M'+at(p)+'C'+l(width)+' '+at(q)+'C'+r(-width)+' '+at(p)+'Z'
}

const headShape='M-3 -17C6 -18 12.2 -13 12.4 -6.5C12.5 -5 11.9 -4 12.3 -2.8C13.2 -.8 15.7 1.8 15.6 3.1C15.4 4.2 13.4 4 13 4.6C13 5.3 14 5.9 13.9 6.8C13.8 7.6 12.9 7.8 13 8.3C13.5 9 13.2 10 12.7 10.8C12.9 13 11.4 15 8.4 15.2C4 15.2 0 13 -3 9.5L-9 8C-13 4 -14.6 1 -14.6 -4C-14.6 -12 -10 -17 -3 -17Z'
const hairShape='M12.2 -8.6C13.2 -15.500 6 -20.4 -2.500 -20.2C-12.500 -19.8 -17.6 -12.500 -16.8 -3.500C-16.3 2.6 -13.500 7 -9.6 8.8C-8 6 -7.4 3.6 -6.2 1.4C-6.8 -1.8 -4.8 -4.4 -1.8 -4.2C-.8 -6.4 -.4 -8.6 .8 -10.6C4.6 -9 8.6 -8.2 12.2 -8.6Z'
const hands={
 open:['M-1.500 -3.5C2 -4.4 6 -4.500 9 -3.6C12 -2.8 15.4 -1.2 15.6 .2C15.7 1.500 13.6 1.4 12 1.6C10.500 3.2 5.500 4.2 2 3.9L-1.500 3.5Z','M2.500 -2C5 -4.6 7.500 -6 9.6 -6.1','M9.500 -.6C11 -.5 12.500 -.2 13.8 .3'],
 fist:['M-1.500 -3.5C1.500 -5.2 6 -5.8 9 -4.2C11.2 -2.8 11.4 2.4 9.2 4.1C6.500 5.8 2 5 -1.500 3.5Z','M4 -2.2C6 -3.2 7.500 -2.6 8.6 -.8','M6.500 1.6C7.500 2 8.500 2 9.500 1.6'],
}
const shoe={back:'M-5.6 -8C-7.500 -2 -10 4 -8.6 9L16 9L16 1.4C11.500 .6 7.8 -3 5.8 -8Z',toe:'M14 .9C20 1.8 24 4.6 24 9L14 9Z',sock:'M-5 -9C-8 -2 -10.4 5 -6.8 7.8C-3 9.8 3 7.6 9 8C14 8.8 20.500 9.4 22 6.8C22.8 4.2 19 2.6 15 1C10 -1 7 -4 5.2 -9Z'}

// Returns a list of shapes, back to front. amount: 0 start to 1 end of the movement. time, in seconds, adds breathing and blinking.
function figure(id,amount,time=0){
 const move=moves[id],shapes=[],fill=(d,color,o)=>shapes.push({d,fill:color,o}),ink=(d,color,w,o)=>shapes.push({d,stroke:color,w,o})
 const breath=Math.sin(time*Math.PI/2),blink=time%3.9>3.74?.12:1,ground=move.prop==='mat'?230:240
 furniture(move.prop,fill,ink)
 const glow=o=>.55+.45*amount+(amount===1?.1*Math.sin(time*4):0)
 const pose=mix(move.from,move.to,amount)
 if(move.front)front(pose.lift);else side()
 return shapes

 function shadow(x,wide){fill(oval([x,241.5],wide,3.2),'#0b2a8c',.35)}
 function hand(p,deg,kind,color,line,flipY=1){const [palm,thumb,crease]=hands[kind];fill(place(palm,p,deg,flipY),color);ink(place(thumb,p,deg,flipY),color,3.4);ink(place(crease,p,deg,flipY),line,.8,.6)}
 function leg(spec,root,far){
  const kind=spec[0],sole=[[-8,9],[-9,4],[16,9],[23,9]]
  let ankle,foot,raise=0
  if(kind==='swing'){const knee=go(root,spec[1],bone.thigh);ankle=go(knee,spec[2],bone.shin);foot=spec[3];return [[root,knee,ankle],foot,0]}
  foot=spec[2]
  if(kind==='tiptoe'){raise=foot;const c=Math.cos(foot*rad),s=Math.sin(foot*rad);ankle=[spec[1]-(15*c-9*s),ground-(15*s+9*c)]}
  else{const c=Math.cos(foot*rad),s=Math.sin(foot*rad);ankle=[spec[1],ground-(far&&move.prop!=='mat'?1.500:0)-Math.max(...sole.map(([x,y])=>x*s+y*c))]}
  return [joint(root,ankle,bone.thigh,bone.shin,1),foot,raise]
 }
 function drawLeg([points,foot,raise],far){
  const end=points[2],white=far?tone.shoeFar:tone.shoe
  fill(limb(points,legForm),far?tone.skinFar:tone.skin)
  if(move.prop==='mat'){fill(cuff(points),white);fill(place(shoe.sock,end,foot),white)}
  else{
   fill(cuff(points),white)
   const ball=go(go(end,foot,15),foot+90,9)
   fill(place(shoe.back,end,foot),white);ink(place('M-7.6 8L15.500 8',end,foot),tone.sole,2.2)
   const toe=place(shoe.toe.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>num(x-15)+' '+num(y-9)),ball,foot-raise)
   fill(toe,white);ink(place('M0 -1L8 -1',ball,foot-raise),tone.sole,2.2)
   ink(place('M6.500 -2.6L9.500 -4.6M9 -.6L12 -2.4',end,foot),tone.sole,1.1)
  }
 }
 function cuff(points){const l=[],r=[];for(const s of [1.76,1.88,2]){const [p,n]=along(points,s),w=formAt(legForm,s)[0]+.9;l.push(shift(p,n,w-.3));r.unshift(shift(p,n,-w-.3))}return 'M'+[...l,...r].map(at).join('L')+'Z'}
 function arm(spec,root){return spec[0]==='bend'?(()=>{const elbow=go(root,spec[1],bone.upper);return [[root,elbow,go(elbow,spec[2],bone.fore)],spec[2]]})():[joint(root,[spec[1],spec[2]],bone.upper,bone.fore,-1),spec[3]]}
 function drawArm([points,turn],far){
  const color=far?tone.skinFar:tone.skin
  hand(points[2],turn,pose.fist?'fist':'open',color,far?'#a56b4d':tone.neck,pose.fist?-1:1)
  fill(limb(points,armForm),color)
  if(!far&&move.work==='biceps')fill(muscle(points[0],points[1],.5,.95,2.6,2.6+amount*1.6),tone.work,glow())
  if(!far&&move.work==='triceps')fill(muscle(points[0],points[1],.5,.97,-2.2,2.8),tone.work,glow())
  const sleeve=cloth(points,armForm,.52,1.2)
  fill(sleeve,far?tone.shirtFar:tone.shirt);if(!far){const [p,n]=along(points,.52),[q]=along(points,.1);ink('M'+at(shift(q,n,-8.6))+'L'+at(shift(p,n,-7.6))+'L'+at(shift(p,n,7.8))+'L'+at(shift(q,n,8.2)),tone.fold,1)}
 }
 function side(){
  // Standing up starts with a lean forward, so some parts follow a curve instead of a straight line.
  const bump=Math.sin(Math.PI*Math.min(1,amount*1.1))*(amount<.91?1:0),extra=move.swing||{}
  let torso=pose.torso+(extra.torso||0)*bump+breath*.25,hip=extra.hip?[pose.hip[0]+extra.hip[0]*bump,pose.hip[1]+extra.hip[1]*bump]:pose.hip
  const neck=pose.neck+(extra.neck||0)*bump,tilt=pose.head+(extra.head||0)*bump+breath*.5
  const body=(u,v)=>go(go(hip,torso,u),torso+90,v),shoulder=body(bone.back,0),skull=go(shoulder,neck,bone.neck)
  const near=leg(pose.near,hip),far=leg(pose.far,go(hip,torso+90,move.prop==='mat'?1:2),true)
  const nearArm=arm(pose.arm,body(bone.back-4,-.5)),farArm=arm(pose.farArm,body(bone.back-4,3.5))
  if(move.prop!=='mat')shadow((near[0][2][0]+far[0][2][0])/2+4+(move.prop==='chair'?-16:0),move.prop==='chair'?52:34)
  drawArm(farArm,true)
  drawLeg(far,true);fill(cloth(far[0],legForm,.74,1.3),tone.shortsFar)
  // Neck and head
  const jaw=go(go(skull,tilt,-4),tilt+90,6),root=body(bone.back-3,0)
  fill(limb([root,mix(root,jaw,.5),jaw],[[0,10,-.5],[.6,7.4,0],[1,6.5,0],[2,6.6,0]]),tone.neck)
  if(move.work==='nape')fill(muscle(root,jaw,.05,1.1,4.4,2.4),tone.work,glow())
  face(skull,tilt)
  // Hips, near leg, shirt
  drawLeg(near)
  fill(cloth(near[0],legForm,.74,1.5),tone.shorts)
  fill(oval(body(1,-1.2),12.6),tone.shorts)
  if(move.work==='quad')fill(muscle(near[0][0],near[0][1],.26,.92,4.6,4.4),tone.work,glow())
  if(move.work==='hamstring')fill(muscle(near[0][0],near[0][1],.24,.9,-4.6,4),tone.work,glow())
  if(move.work==='calf')fill(muscle(near[0][1],near[0][2],.1,.7,-4.6,3.2),tone.work,glow())
  const chest=14+breath*.7
  fill(curve([body(0,-12.6),body(16,-10.4),body(38,-12.6),body(51,-11),body(59.5,-5.8),body(58,4.5),body(50,10.6),body(38,chest),body(18,12.4+breath*.3),body(0,12.8)])+'Z',tone.shirt)
  ink(curve([body(60,-6),body(57.4,0),body(57.8,5.5)]),tone.fold,1.6)
  if(move.work==='glute')fill(oval(body(-5,-6.6),4.8,6.8,torso+78),tone.work,glow())
  drawArm(nearArm)
 }
 function face(c,turn){
  fill(place(headShape,c,turn),tone.skin)
  fill(oval(go(go(c,turn,6.500),turn+90,5),2.8),tone.work,.2)
  fill(place(hairShape,c,turn),tone.hair)
  fill(oval(go(go(c,turn,-3.2),turn+90,.6),2.7,3.9,turn+8),tone.skin)
  ink(place('M-2.2 -1.4C-4.2 -2 -4.8 .6 -3.4 2.4',c,turn),tone.skinFar,.9)
  fill(oval(go(go(c,turn,8.2),turn+90,-1.6),1.15,1.65*blink,turn),tone.ink)
  ink(place('M5.8 -6C7.4 -7.2 9.6 -7.2 11 -6.2',c,turn),tone.hair,1.3)
  ink(place('M12.9 7.7C11.6 8.4 10 8.2 8.8 7.2',c,turn),'#a5563f',1.1)
 }
 // Seen from the front, for the one movement that goes out to the side.
 function front(lift){
  const x=204-lift*.09,hipY=132.6,top=77-breath*.4
  const stance=joint([x-8.5,hipY],[199,231],bone.thigh,bone.shin,-1),knee=go([x+8.5,hipY],88-lift,bone.thigh),raised=[[x+8.5,hipY],knee,go(knee,89-lift,bone.shin)]
  const hold=joint([x-19,top+5],[148,127],bone.upper,bone.fore,1),hang=joint([x+19,top+5],[x+31,top+69],bone.upper,bone.fore,1)
  shadow(206,36)
  const foot=(p,turn)=>{fill(place('M-5.2 -7C-6 -2 -8 3 -7.8 9L7.8 9C8 3 6 -2 5.2 -7Z',p,turn),tone.shoe);ink(place('M-6.6 8L6.6 8',p,turn),tone.sole,2.2);ink(place('M-2.8 -1L2.8 -1M-3.2 1.8L3.2 1.8',p,turn),tone.sole,1.1)}
  for(const [points,turn] of [[stance,0],[raised,-lift]]){fill(limb(points,legFront),tone.skin);fill(cuff(points),tone.shoe);foot(points[2],turn);fill(cloth(points,legFront,.74,1.3),tone.shorts)}
  fill('M'+at([x-17,118])+'L'+at([x+17,118])+'L'+at([x+19,138])+'L'+at([x,146])+'L'+at([x-19,138])+'Z',tone.shorts)
  fill(muscle(raised[0],raised[1],-.02,.6,6.4,3),tone.work,glow())
  for(const [points,turn,flipY] of [[hold,176,-1],[hang,86,-1]]){hand(points[2],turn,'open',tone.skin,tone.neck,flipY);fill(limb(points,armForm),tone.skin);fill(cloth(points,armForm,.52,1.2),tone.shirt)}
  fill(limb([[x,74],[x,66],[x,58]],[[0,8.5,0],[1,6.6,0],[2,6.6,0]]),tone.neck)
  const w=breath*.4
  fill(curve([[x-17.5,137],[x-15,112],[x-17-w,94],[x-22,80],[x-9,72.5],[x,76],[x+9,72.5],[x+22,80],[x+17+w,94],[x+15,112],[x+17.5,137]])+'Z',tone.shirt)
  ink(curve([[x-8.5,73],[x,77.4],[x+8.5,73]]),tone.fold,1.6)
  ink('M'+at([x-16.6,91])+'L'+at([x-15.6,104])+'M'+at([x+16.6,91])+'L'+at([x+15.6,104]),tone.fold,1)
  const c=[x,48.5+breath*.2]
  for(const s of [-1,1])fill(oval([c[0]+s*13.2,c[1]+1],2.6,3.8),tone.neck)
  fill(place('M0 -17C9 -17 13.4 -11 13 -2C12.6 7 7.500 15.6 0 15.8C-7.500 15.6 -12.6 7 -13 -2C-13.4 -11 -9 -17 0 -17Z',c),tone.skin)
  fill(place('M-13.6 -1C-16.500 -13 -10 -20.500 1 -20.4C11.500 -20.2 16.2 -12.500 13.6 -1C12.500 -3.500 12.4 -6.500 11 -9C6 -8 -2 -9 -5.500 -12.500C-7 -9.500 -11.500 -8 -12.2 -5C-12.6 -3.500 -13 -2.500 -13.6 -1Z',c),tone.hair)
  for(const s of [-1,1]){fill(oval([c[0]+s*5.2,c[1]-.6],1.25,1.7*blink),tone.ink);ink(place('M'+s*3+' -4.9C'+s*4.5+' -5.9 '+s*6.500+' -5.9 '+s*7.8+' -4.8',c),tone.hair,1.3);fill(oval([c[0]+s*7.4,c[1]+5],2.5,2),tone.work,.2)}
  ink(place('M.4 .8C1.6 2.8 1.8 4 -.4 4.2',c),tone.neck,1.2)
  ink(place('M-3.6 8.2C-1.8 10.2 1.8 10.2 3.6 8.2',c),'#a5563f',1.2)
 }
}
function furniture(prop,fill,ink){
 const box=(x,y,w,tall,r)=>'M'+at([x+r,y])+'L'+at([x+w-r,y])+'A'+r+' '+r+' 0 0 1 '+at([x+w,y+r])+'L'+at([x+w,y+tall-r])+'A'+r+' '+r+' 0 0 1 '+at([x+w-r,y+tall])+'L'+at([x+r,y+tall])+'A'+r+' '+r+' 0 0 1 '+at([x,y+tall-r])+'L'+at([x,y+r])+'A'+r+' '+r+' 0 0 1 '+at([x+r,y])+'Z'
 const counter=x=>{fill(box(x+6,130,62,111,2),tone.propFar);ink('M'+at([x+37,144])+'V240M'+at([x+30,158])+'V172M'+at([x+44,158])+'V172',tone.prop,2);fill(box(x,129,74,8,3),tone.prop)}
 ink('M60 242H340',tone.prop,3)
 if(prop==='chair'){ink('M161 198V240M203 198V240',tone.propFar,5);ink('M153 118L155 240M211 198V240',tone.prop,6);fill(box(146,110,10,66,5),tone.prop);fill(box(150,192,66,9,4),tone.prop)}
 if(prop==='counter')counter(244)
 if(prop==='rail')counter(76)
 if(prop==='wall')fill(box(292,14,12,228,3),tone.prop)
 if(prop==='mat')fill(box(74,230,262,10,5),tone.prop)
}
// The arrow beside the movement. way: 1 out, -1 back.
function arrow(id,way=1){const [x,y,turn]=moves[id].cue;return {d:place('M-11 0L12 0M5 -6.500L12 0L5 6.500',[x,y],turn+(way<0?180:0)),stroke:tone.work,w:3.6}}
const viewOf=id=>moves[id].view||[37,8,326,244.5]
