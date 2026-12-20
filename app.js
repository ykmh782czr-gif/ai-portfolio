const $=s=>document.querySelector(s)
for(let i=0;i<6;i++)$('.logo').innerHTML+='<i style="transform:rotate('+i*30+'deg)"></i>'
function draw(){
const ctx=$('canvas').getContext('2d'),{sin,cos,PI}=Math
ctx.translate(750,540);ctx.scale(1.15,.88);ctx.rotate(-.27)
const point=t=>[157*(sin(t)+2*sin(2*t)),157*(cos(t)-2*cos(2*t)),230*sin(3*t)]
const unit=v=>v.map(x=>x/Math.hypot(...v)),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const parts=[]
for(let i=0;i<=420;i++){
let t=i*PI/210,p=point(t),v=unit(point(t+.001).map((x,j)=>x-p[j])),a=unit(cross(v,[0,0,1])),b=cross(v,a)
let pts=[]
for(let k=0;k<=100;k++){
let u=k*PI/50,n=a.map((x,j)=>x*cos(u)+b[j]*sin(u))
pts.push([...p.map((x,j)=>x+118*n[j]),n[2]*.65-n[1]*.55-n[0]*.4])}
parts.push(pts)}
let faces=[]
for(let i=1;i<parts.length;i++)for(let k=1;k<=100;k++){
let q=[parts[i-1][k-1],parts[i][k-1],parts[i][k],parts[i-1][k]]
faces.push([q.reduce((s,p)=>s+p[2],0),q,k])}
for(let [z,q,k] of faces.sort((a,b)=>a[0]-b[0])){
ctx.beginPath();for(let p of q)ctx.lineTo(...p.slice(0,2));ctx.closePath()
ctx.fillStyle=ctx.strokeStyle='hsl(256,89%,'+(46+q[0][3]*30+z*.014)+'%)';ctx.lineWidth=2;ctx.stroke();ctx.fill()
ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);ctx.lineTo(q[3][0],q[3][1]);ctx.lineWidth=2.2;ctx.strokeStyle='#27105aae';ctx.stroke()
}}
draw()
const art={
chat:'<g transform="rotate(-9)"><path fill="url(#dots)" d="M-78 -51h130q19 0 19 19v55q0 17-17 17h-88l-36 24 6-24h-12q-15 0-15-17v-55q0-19 15-19Z"/><path fill="white" d="M-70 -60H60q19 0 19 19v55q0 17-17 17h-88l-36 24 6-24h-14q-15 0-15-17v-55q0-19 15-19Z"/><path d="M-59 -34h98m-98 17h70M-59 0h48"/></g><g transform="translate(52 33) rotate(9)"><path fill="#20192c" d="M-36 -32h72q15 0 15 15v31q0 15-15 15l4 20-26-20h-50q-15 0-15-15v-31q0-15 15-15Z"/><path stroke="white" stroke-width="9" stroke-dasharray=".1 20" d="M-20 0h41"/></g>',
doc:'<g transform="rotate(-12)"><path fill="url(#dots)" d="M-68-68H43V75H-68Z"/><path fill="white" d="M-57-79H25L55-49V66H-57Z"/><path d="M25-79v30h30M-38-51H0M-38-32h68M-38-12h68M-38 8h68M-38 28h20M-38 45h20"/></g><path stroke-width="16" d="M65 45l32 32"/><circle cx="37" cy="18" r="40" fill="#ffefdf" stroke-width="6"/><path d="M16 9h43M16 25h34" stroke-width="5"/>',
wind:'<path fill="url(#dots)" d="M-120 58Q-60 15 16 49T125 60Q50 91-120 58Z"/><path fill="white" d="M-18 60l5-87h5l5 87Z"/><g transform="translate(-10 -28)">'+[0,120,240].map(a=>'<path transform="rotate('+a+')" fill="white" d="M0 0L-8-26 13-68 5-18Z"/>').join('')+'<circle r="7"/></g><path d="M64 46v-49L58-40 64-3 99 10 64-3 36 22M-119-43q9-2 16 8 6-12 16-12m-5-15q9-2 14 6 6-11 15-12" fill="none"/>',
bars:'<path fill="white" d="M-83 62V8h35v54m20 0v-95H7v95m20 0V-71h35V62"/><path fill="url(#dots)" d="M-83 62V8h35v54m75 0V-71h35V62"/><path d="M-108 62H97"/>',
card:'<g transform="rotate(-15)"><rect x="-96" y="-55" width="192" height="120" rx="14" fill="url(#dots)"/><rect x="-88" y="-64" width="192" height="120" rx="14" fill="white"/><path stroke-width="19" d="M-86-31h187"/><path d="M-68 22H0m16 0h16"/></g>',
lens:'<path stroke-width="22" d="M20 20l64 55"/><circle cx="-19" cy="-13" r="64" fill="white" stroke-width="7"/><path fill="url(#dots)" d="M-62-33Q-52 28 16 16A46 46 0 0 1-62-33Z"/>',
sheep:'<path stroke-width="11" d="M-50 30v36m76-36v36"/><path fill="white" d="M-71 14Q-110-19-68-32Q-64-69-30-53Q-4-89 22-53Q63-65 62-27Q93 10 48 24Q39 60 4 41Q-29 66-39 40Q-74 50-71 14Z"/><ellipse cx="57" cy="-5" rx="32" ry="38"/><path stroke="white" stroke-width="7" d="M47-12v1m20 0v1"/>',
spark:'<path fill="white" d="M-10-85L8-21 77 0 8 19-10 85-29 19-96 0-29-21Z"/>'}
const links={"0": [["Open app", "https://sara-cairati-company-policy-assistant.streamlit.app/"], ["GitHub", "https://github.com/ykmh782czr-gif/company-policy-assistant"]], "4": [["Open app", "https://ai-interview-simulator-fstakrgxkuam5jzikjgh7c.streamlit.app/"], ["GitHub", "https://github.com/ykmh782czr-gif/ai-interview-simulator"], ["Local version", "https://github.com/ykmh782czr-gif/AI-Interview-Simulator-Local"]], "6": [["Open app", "https://pcard-audit-si8yyrjwgvqryfv45kpbzj.streamlit.app/"], ["GitHub", "https://github.com/ykmh782czr-gif/pcard-audit"]], "17": [["Open app","https://exam-studio-preview.exam-studio-hosted.workers.dev/"],["GitHub", "https://github.com/ykmh782czr-gif/exam-studio"]], "18": [["Open app","https://ykmh782czr-gif.github.io/pokemon-evolve-advisor/"],["GitHub", "https://github.com/ykmh782czr-gif/pokemon-evolve-advisor"]], "19": [["GitHub", "https://github.com/ykmh782czr-gif/Build-an-LLM"]]}
function picture(i){
let [name,cat,key]=projects[i],bg=['#d6c9ff','#ffcca7','#bee5d3','#ffe595','#c6dcff','#f4c4db'][i%6]
return '<div class="art" style="background:'+bg+'"><svg aria-hidden="true" viewBox="-180 -110 360 220"><defs><pattern id="dots'+i+'" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#211a2a"/></pattern></defs><g stroke="#211a2a" fill="#211a2a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 7)">'+art[key].replaceAll('#dots','#dots'+i)+'<path d="M98-74q1 16 15 17-14 1-15 17-2-16-16-17 14-1 16-17ZM-120 10v20m-10-10h20"/></g></svg><span class="tag">'+cat+'</span></div>'}
const modal=$('dialog')
function detail(i){
let [name,cat,key,summary,body,note,tools]=projects[i]
$('article').innerHTML='<div class="eyebrow">'+cat+'</div><h2 id="title">'+name+'</h2><p>'+body+'</p><h3>'+([2,3,10,14,15].includes(i)?'What I found':'My perspective')+'</h3><p>'+note+'</p><h3>Tools & methods</h3><p>'+tools+'</p>'+(links[i]||[]).map(([label,url])=>'<a class="action" target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+'</a>').join('')
modal.setAttribute('aria-labelledby','title');modal.showModal();modal.scrollTop=0}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&& !modal.getBoundingClientRect().toJSON().width)return;if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
function show(cat){
$('#grid').replaceChildren()
document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat))
projects.forEach(([name,type,key,summary],i)=>{
if(cat!=='All'&&type!==cat)return
let b=document.createElement('button');b.className='tile';b.innerHTML=picture(i)+'<h3>'+name+'</h3><p>'+summary+'</p>';b.onclick=()=>detail(i);$('#grid').append(b)})
$('#count').textContent=$('#grid').children.length}
for(let cat of ['All','Accounting','Apps','Research','Analytics','Personal']){let b=document.createElement('button');b.textContent=cat;b.onclick=()=>show(cat);$('.filters').append(b)}
show('All')
