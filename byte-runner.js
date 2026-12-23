// Byte Runner — original 8-bit platformer. No external assets or dependencies.
(() => {
  'use strict';
  const W=480,H=270,END=2460,GROUND=224;
  const platforms=[[0,224,390,46],[446,224,310,46],[818,224,324,46],[1202,224,370,46],[1634,224,348,46],[2046,224,414,46],
    [130,174,80,12],[260,142,78,12],[490,170,84,12],[635,138,78,12],[860,174,88,12],[1020,145,84,12],[1255,172,96,12],[1440,142,76,12],[1690,174,96,12],[1828,140,80,12],[2110,174,88,12],[2270,140,90,12]];
  const spikes=[[332,208],[690,208],[1092,208],[1508,208],[1910,208],[2200,208]];
  const collectiblePositions=[[80,190],[160,146],[190,146],[283,114],[311,114],[475,190],[515,142],[545,142],[660,110],[835,193],[887,145],[917,145],[1054,117],[1226,190],[1282,144],[1322,144],[1467,114],[1660,190],[1720,146],[1760,146],[1856,112],[2072,192],[2138,146],[2172,146],[2300,112],[2370,190]];
  const sentryPaths=[[555,625],[930,1000],[1355,1435],[1778,1830],[2300,2380]];
  const checkpoints=[40,822,1638];
  const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
  class Game {
    constructor(){this.reset()}
    reset(){this.state='ready';this.lives=3;this.score=0;this.tick=0;this.checkpoint=0;this.camera=0;this.items=collectiblePositions.map(([x,y])=>({x,y,w:12,h:12,taken:false}));this.sentries=sentryPaths.map(([min,max])=>({x:min,y:208,w:20,h:16,min,max,dir:1}));this.spawn()}
    spawn(){this.p={x:checkpoints[this.checkpoint],y:GROUND-24,w:18,h:24,vx:0,vy:0,grounded:true,face:1,immune:80};this.camera=Math.max(0,this.p.x-118)}
    hurt(){if(this.p.immune>0&&this.p.y< H+35)return;this.lives--;if(this.lives<=0){this.state='lost'}else this.spawn();this.events.push('hurt')}
    step(input){
      this.events=[];if(this.state!=='playing')return this.events;
      this.tick++;const p=this.p;let direction=(input.right?1:0)-(input.left?1:0);
      p.vx=direction*3.25;if(direction)p.face=direction;
      if(input.jump&&p.grounded){p.vy=-10.7;p.grounded=false;this.events.push('jump')}
      p.x=Math.max(0,Math.min(END-p.w,p.x+p.vx));
      const oldBottom=p.y+p.h;p.vy=Math.min(13,p.vy+.57);p.y+=p.vy;p.grounded=false;
      for(const [x,y,w,h] of platforms){if(p.vy>=0&&oldBottom<=y+.1&&p.y+p.h>=y&&p.x+p.w>x&&p.x<x+w){p.y=y-p.h;p.vy=0;p.grounded=true;break}}
      if(p.immune>0)p.immune--;
      for(const s of this.sentries){s.x+=s.dir*.85;if(s.x>=s.max||s.x<=s.min){s.x=Math.max(s.min,Math.min(s.max,s.x));s.dir*=-1}}
      for(const item of this.items){if(!item.taken&&overlap(p,item)){item.taken=true;this.score++;this.events.push('collect')}}
      for(let i=1;i<checkpoints.length;i++)if(i>this.checkpoint&&p.x>=checkpoints[i]&&p.grounded&&p.y+p.h>=GROUND-1){this.checkpoint=i;this.events.push('checkpoint')}
      if(p.y>H+35){this.hurt();return this.events}
      for(const [x,y] of spikes)if(overlap(p,{x:x+3,y:y+5,w:20,h:11})){this.hurt();break}
      for(const s of this.sentries)if(overlap(p,s)){this.hurt();break}
      if(p.x>=END-60&&p.grounded&&this.state==='playing'){this.state='won';this.events.push('win')}
      this.camera=Math.max(0,Math.min(END-W,p.x-120));return this.events
    }
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={Game,platforms,spikes,END,GROUND};return}
  const q=id=>document.getElementById(id),canvas=q('screen'),ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
  const game=new Game();let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'es',muted=false,raf=0,last=0,acc=0,held={left:false,right:false,jump:false},jumpQueued=false,audio=null,musicTimer=0,noteIndex=0;
  const words={
    es:{title:'Byte Runner',mission:'Recuperá los datos y llegá a la terminal.',data:'Datos',lives:'Vidas',best:'Récord',zone:'Sector',start:'Iniciar partida',resume:'Continuar',pause:'Pausar',restart:'Nueva partida',sound:'Audio: sí',mute:'Audio: no',left:'Izquierda',right:'Derecha',jump:'Saltar',keys:'Teclado: A/D o ←/→ · Espacio o ↑ para saltar · P para pausar',touch:'Mantené una flecha para avanzar. Tocá Saltar para esquivar obstáculos.',ready:'¡Listo para comenzar!',paused:'Partida en pausa',lost:'Fin de la partida',won:'¡Misión cumplida!',again:'Volver a jugar',screen:'Plataformas retro: robot, obstáculos y datos coleccionables.'},
    en:{title:'Byte Runner',mission:'Recover the data and reach the terminal.',data:'Data',lives:'Lives',best:'Best',zone:'Sector',start:'Start game',resume:'Resume',pause:'Pause',restart:'New game',sound:'Audio: on',mute:'Audio: off',left:'Left',right:'Right',jump:'Jump',keys:'Keyboard: A/D or ←/→ · Space or ↑ to jump · P to pause',touch:'Hold an arrow to move. Tap Jump to clear obstacles.',ready:'Ready to run!',paused:'Game paused',lost:'Game over',won:'Mission complete!',again:'Play again',screen:'Retro platformer: robot, obstacles and collectible data.'}};
  const tr=k=>words[lang][k];
  let best=0;try{best=Number(localStorage.getItem('byte-runner-best'))||0}catch{}
  function updateLabels(){document.documentElement.lang=lang;for(const e of document.querySelectorAll('[data-text]'))e.textContent=tr(e.dataset.text);canvas.setAttribute('aria-label',tr('screen'));q('left').setAttribute('aria-label',tr('left'));q('right').setAttribute('aria-label',tr('right'));q('jump').setAttribute('aria-label',tr('jump'));hud();overlay()}
  function hud(){q('data').textContent=game.score+'/'+game.items.length;q('lives').textContent='♥'.repeat(game.lives)||'—';q('best').textContent=best;q('zone').textContent=(game.checkpoint+1)+'/3';q('sound').textContent=tr(muted?'mute':'sound');q('sound').setAttribute('aria-pressed',String(!muted));q('pause').textContent=tr(game.state==='paused'?'resume':'pause');q('pause').disabled=!['paused','playing'].includes(game.state)}
  function overlay(){const active=game.state==='playing';q('overlay').hidden=active;if(active)return;q('message').textContent=tr(game.state==='ready'?'ready':game.state==='paused'?'paused':game.state==='won'?'won':'lost');q('start').textContent=tr(game.state==='ready'?'start':game.state==='paused'?'resume':'again')}
  function audioUnlock(){if(muted)return;try{audio ||=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
  function tone(f,d=.09,v=.035,kind='square'){if(muted||!audio||audio.state!=='running')return;const o=audio.createOscillator(),g=audio.createGain(),now=audio.currentTime;o.type=kind;o.frequency.value=f;g.gain.setValueAtTime(v,now);g.gain.exponentialRampToValueAtTime(.001,now+d);o.connect(g);g.connect(audio.destination);o.start(now);o.stop(now+d+.005)}
  const melody=[392,0,440,523,494,440,392,0,330,392,440,0,523,494,440,0,349,392,466,523,466,392,349,0,330,392,440,494,440,392,330,0];
  function stopMusic(){clearInterval(musicTimer);musicTimer=0}
  function music(){stopMusic();if(muted||game.state!=='playing')return;musicTimer=setInterval(()=>{const n=melody[noteIndex++%melody.length];if(n)tone(n,.13,.022);if(noteIndex%4===1)tone((n||392)/2,.17,.035,'triangle')},155)}
  function soundEvent(e){if(e==='jump')tone(360,.13,.045);if(e==='collect'){tone(880,.08,.055);tone(1320,.12,.018)}if(e==='hurt')tone(100,.23,.06,'sawtooth');if(e==='checkpoint')tone(659,.25,.035);if(e==='win')tone(1047,.5,.06)}
  function run(){if(game.state==='lost'||game.state==='won')game.reset();game.state='playing';audioUnlock();music();last=0;acc=0;hud();overlay();q('screen').focus({preventScroll:true});if(!raf)raf=requestAnimationFrame(loop)}
  function pause(){if(game.state==='playing'){game.state='paused';stopMusic();clearInput();if(raf)cancelAnimationFrame(raf);raf=0;hud();overlay()}else if(game.state==='paused')run()}
  function reset(){stopMusic();if(raf)cancelAnimationFrame(raf);raf=0;clearInput();game.reset();draw();run()}
  function finish(){stopMusic();best=Math.max(best,game.score);try{localStorage.setItem('byte-runner-best',best)}catch{}hud();overlay()}
  function clearInput(){held.left=held.right=held.jump=false;jumpQueued=false;for(const b of document.querySelectorAll('[data-control]'))b.classList.remove('pressed')}
  function loop(now){raf=0;if(game.state!=='playing')return;if(!last)last=now;acc=Math.min(100,acc+now-last);last=now;while(acc>=1000/60&&game.state==='playing'){const input={left:held.left,right:held.right,jump:jumpQueued||held.jump};jumpQueued=false;for(const e of game.step(input))soundEvent(e);acc-=1000/60}draw();hud();if(game.state==='playing')raf=requestAnimationFrame(loop);else finish()}
  function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
  function draw(){
    const c=game.camera,t=game.tick;rect(0,0,W,H,'#10182c');rect(0,100,W,170,'#14213a');
    // Hand-drawn pixel cityscape, three parallax layers.
    for(let i=0;i<32;i++){const x=((i*73-c*.12)%W+W)%W;rect(x,(i*47)%105,2,2,i%3?'#647da0':'#dfc7ff')}
    rect(354-c*.035,24,40,40,'#e5b7ad');rect(350-c*.035,32,48,24,'#e5b7ad');rect(350-c*.035,49,48,3,'#cf7c97');rect(350-c*.035,56,48,3,'#cf7c97');
    for(let i=-1;i<18;i++){let x=i*68-(c*.25%68),h=30+((i+22)*37)%66;rect(x,190-h,56,h,'#1e304d');for(let j=0;j<4;j++)for(let k=0;k<3;k++)if((i+j+k)%3===0)rect(x+7+k*14,194-h+j*12,5,4,'#38627a')}
    rect(0,239,W,31,'#0b1223');for(let x=-(c%24);x<W;x+=24)rect(x,248,12,3,'#384c65');
    for(const [x,y,w,h] of platforms){const px=x-c;if(px+w<0||px>W)continue;rect(px,y,w,h,'#263b4c');rect(px,y,w,4,'#65d3b5');rect(px,y+4,w,3,'#397e83');for(let j=0;j<w;j+=24){rect(px+j,y+11,2,Math.min(14,h-10),'#17283c');rect(px+j+4,y+14,12,2,'#3c5267')}}
    for(const [x,y] of spikes){for(let j=0;j<3;j++){let a=x-c+j*8;rect(a+3,y,2,5,'#f9b27c');rect(a+2,y+5,4,5,'#ed806d');rect(a,y+10,8,6,'#b84c63')}}
    for(const item of game.items){if(item.taken)continue;let x=item.x-c,y=item.y+Math.round(Math.sin(t/14+item.x)*2);rect(x+3,y,6,12,'#f9df82');rect(x,y+3,12,6,'#f9df82');rect(x+4,y+3,4,6,'#fff3bb')}
    for(const s of game.sentries){let x=s.x-c;rect(x+3,s.y,14,3,'#f08ca5');rect(x,s.y+3,20,10,'#c75b81');rect(x+4,s.y+5,12,4,'#351d41');rect(x+7,s.y+6,3,2,'#fef2a7');rect(x+2,s.y+13,5,3,'#713758');rect(x+13,s.y+13,5,3,'#713758')}
    for(const [i,x] of checkpoints.entries()){if(i===0)continue;rect(x-c+10,GROUND-50,3,50,'#596e93');rect(x-c+13,GROUND-49,21,12,i<=game.checkpoint?'#b6f477':'#7785aa')}
    const goal=END-49-c;rect(goal,GROUND-67,35,67,'#254b67');rect(goal+5,GROUND-61,25,30,'#0f2335');rect(goal+8,GROUND-57,19,4,'#82e4c0');rect(goal+8,GROUND-49,12,4,'#82e4c0');rect(goal+12,GROUND-24,10,5,'#d7bc82');
    const p=game.p,x=p.x-c,y=p.y;if(p.immune<=0||Math.floor(t/6)%2===0){rect(x+4,y,10,3,'#ddedb8');rect(x+2,y+3,14,12,'#92ddcb');rect(x+4,y+5,10,6,'#22344e');rect(x+(p.face>0?10:5),y+6,3,3,'#e4ff99');rect(x+4,y+15,10,7,'#688bd2');rect(x,y+15,4,5,'#8ed1c4');rect(x+14,y+15,4,5,'#8ed1c4');let shift=p.vx&&p.grounded?Math.floor(t/5)%2*2:0;rect(x+3,y+22-shift,5,2+shift,'#cedce3');rect(x+10,y+22,5,2,'#cedce3')}
  }
  q('start').addEventListener('click',run);q('restart').addEventListener('click',reset);q('pause').addEventListener('click',pause);
  q('sound').addEventListener('click',()=>{muted=!muted;if(muted){stopMusic();if(audio)audio.suspend().catch(()=>{})}else{audioUnlock();music()}hud()});
  const keyMap={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',ArrowUp:'jump',w:'jump',W:'jump',' ':'jump'};
  document.addEventListener('keydown',e=>{if(e.target instanceof HTMLButtonElement&&[' ','Enter'].includes(e.key))return;const k=keyMap[e.key];if(k&&game.state==='playing'){e.preventDefault();if(k==='jump'&&!held.jump)jumpQueued=true;held[k]=true}else if(e.key.toLowerCase()==='p'&&!e.repeat)pause()});
  document.addEventListener('keyup',e=>{const k=keyMap[e.key];if(k)held[k]=false});
  for(const b of document.querySelectorAll('[data-control]')){const k=b.dataset.control;b.addEventListener('pointerdown',e=>{if(game.state!=='playing')return;e.preventDefault();b.setPointerCapture(e.pointerId);if(k==='jump')jumpQueued=true;held[k]=true;b.classList.add('pressed')});const release=()=>{held[k]=false;b.classList.remove('pressed')};for(const evt of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(evt,release)}
  window.addEventListener('blur',()=>{clearInput();if(game.state==='playing')pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&game.state==='playing')pause()});window.addEventListener('pagehide',()=>{stopMusic();if(raf)cancelAnimationFrame(raf);if(audio)audio.close().catch(()=>{})});
  window.addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&e.data?.type==='portfolio-language'){lang=e.data.lang==='en'?'en':'es';updateLabels();sendHeight()}});
  function sendHeight(){if(parent!==window)parent.postMessage({type:'runner-height',height:Math.ceil(document.body.getBoundingClientRect().height)},location.origin)}
  if('ResizeObserver'in window)new ResizeObserver(sendHeight).observe(document.body);
  updateLabels();draw();sendHeight();
})();
