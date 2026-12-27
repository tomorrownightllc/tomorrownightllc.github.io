const one=s=>document.querySelector(s), calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const art=one('.visual,.art');
if(art&&!calm){
 const position=(x,y)=>{
  const style=art.style;
  style.setProperty('--rx',-y*5+'deg');style.setProperty('--ry',x*7+'deg');
  style.setProperty('--mx',50+x*30+'%');style.setProperty('--my',48+y*30+'%');
  style.setProperty('--tx',x*23+'px');style.setProperty('--ty',y*19+'px')
 };
 art.addEventListener('pointermove',e=>{const box=art.getBoundingClientRect();position(2*(e.clientX-box.left)/box.width-1,2*(e.clientY-box.top)/box.height-1)});
 art.onpointerleave=()=>position(0,0)
}
if(one('.phone')){
 let amount=16;
 function render(){
  one('.count').textContent=amount;
  one('.progress').style.setProperty('--amount',Math.min(100,100*amount/72)+'%');
  one('.percentage').textContent=Math.round(amount/72*100)+'% of your starting goal';
 }
 document.querySelectorAll('.drink').forEach(b=>b.onclick=()=>{
   amount=Math.round((amount+Number(b.dataset.add))*10)/10;render();
   if(calm)return;
   const wave=document.createElement('span');wave.className='wave';art.append(wave);wave.onanimationend=()=>wave.remove();
   one('.count').animate([{opacity:.5,transform:'translateY(2px)'},{opacity:1,transform:'none'}],{duration:350})
 });
 one('#reset').onclick=()=>{amount=16;render()};
}
if(one('.ticket')){
 const stamp=one('.stamp'),replay=one('.replay'),item=one('.ticket .line:nth-of-type(2)');
 stamp.onclick=replay.onclick=()=>{
  const pending=art.classList.toggle('open');
  stamp.setAttribute('aria-pressed',String(!pending));
  stamp.textContent=pending?'+':'✓';
  item.firstChild.nodeValue=pending?'Jacket · pending ':'Jacket return ';
  one('.sum').textContent=pending?'$12.50':'$96.50';
  replay.textContent=pending?'Confirm $84 refund':'Replay the $84 refund ↻';
  if(!calm&&!pending)stamp.animate([{transform:'scale(1.75) rotate(-12deg)',opacity:0},{transform:'scale(.91) rotate(13deg)',opacity:1,offset:.72},{transform:'scale(1) rotate(13deg)'}],{duration:380})
 }
}
if(one('.studio')){
 const c=one('canvas'),g=c.getContext('2d');
 let w,h,t=0,last=0,shift=0,aim=0,heat=0,target=0;
 function size(){
  w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio,2);
  c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);draw()
 }
 function draw(){
  g.clearRect(0,0,w,h);
  const line=g.createLinearGradient(w*.34,0,w,0);
  line.addColorStop(0,'rgba(16,108,114,0)');line.addColorStop(.54,'rgba(18,132,139,.09)');
  line.addColorStop(1,'rgba('+Math.round(26+202*heat)+','+Math.round(139-42*heat)+','+Math.round(143-88*heat)+',.39)');
  g.lineWidth=1;g.strokeStyle=line;
  for(let j=0;j<95;j++){
   let f=j/94;
   g.beginPath();
   for(let k=0;k<=220;k++){
    let u=k/220,x=w*(.32+.7*u);
    let a=u-.68-.09*shift-.068*Math.cos(f*2.5+t);
    let y=(.34+.44*f-.3*Math.exp(-a*a*22)+.12*Math.sin(8*u+f*3.4+t)+.064*Math.cos(f*4.2-u*6-t*.4)+heat*.07)*h;
    g.lineTo(x,y)
   }
   g.stroke()
  }
 }
 function loop(now){
  if(now-last>45){
   t+=Math.min(60,now-last)*.000185;last=now;
   shift+=(aim-shift)*.09;heat+=(target-heat)*.08;draw()
  }
  requestAnimationFrame(loop)
 }
 window.onresize=size;size();
 if(!calm){
  window.onpointermove=e=>aim=e.clientY/h*2-1;
  document.querySelectorAll('.catalog a').forEach((a,i)=>{
   a.onpointerenter=a.onfocus=()=>{target=i;aim=i?1:-1};
   a.onpointerleave=a.onblur=()=>target=0
  });
  requestAnimationFrame(loop)
 }
}
