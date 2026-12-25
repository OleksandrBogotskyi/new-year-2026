function sportsTV(p){
 const controls=p.shows.map((s,i)=>`<button data-channel="${i}" aria-pressed="${i===0}">${s.date}</button>`).join('')
 const jersey=`<svg class="kit" viewBox="0 0 360 244" role="img" aria-label="Мальована футбольна форма Дейзі з номером 10">
 <g stroke="#eee5c4" opacity=".72"><path d="M18 13h324v218H18ZM180 13v218M18 64h43v116H18m324 0h-43V64h43M18 93h20v58H18m324 0h-20V93h20"/><circle cx="180" cy="122" r="47"/></g>
 <g transform="rotate(6 180 120)" stroke="#381f31" stroke-width="4">
 <path d="M96 100Q50 58 72 26l10 35 26-16M239 57l18-22 7 33 27-9-24 36" stroke="#ffe4a9"/>
 <path fill="#932342" d="M147 25q33 25 66 0l41 17 38 56-43 27-8-17 5 105q-64 12-132 0l5-105-8 17-43-27 38-56z"/>
 <path fill="#20395c" stroke="none" d="M164 36h32v181h-32zm-44 7 12-6v176l-16-2 6-118-15 22-27-17 31-50zm121 0-13-6v176l16-2-6-118 15 22 27-17-31-50z"/>
 <path d="M146 26q33 38 68 0M80 91l31 20m139 0 31-20" stroke="#ffce80"/>
 <g stroke="none" fill="#ffe7a2" text-anchor="middle" font-family="Unbounded, sans-serif" font-weight="800"><text x="180" y="97" font-size="21">ДЕЙЗІ</text><text x="180" y="178" font-size="76">10</text></g></g></svg>`
 const scenes=p.shows.map(({key},i)=>`<div class="air" ${i?'hidden':''}>${key?`<button data-zoom="${key}" aria-label="Збільшити фото. ${photos[key]}"><img src="assets/${key}.webp" alt="${photos[key]}"></button>`:jersey}</div>`).join('')
 const television=`<div class="receiver"><div class="screen">${scenes}</div>
 <div class="speaker" aria-hidden="true"><i></i>МУР TV<b></b></div></div>`
 return `<div class="broadcast"><div class="tvTitle">${heading(p.title)}</div>${television}
 <div class="channels" role="group" aria-label="Перемикай дати">${controls}</div>
 <div class="commentary" aria-live="polite">${lines(p.shows[0].lines)}</div></div>`
}
function setupTV(el,p){
 const keys=el.querySelectorAll('[data-channel]'),scenes=el.querySelectorAll('.air')
 keys.forEach((key,i)=>key.onclick=()=>{
   if(!scenes[i].hidden)return
   keys.forEach((b,k)=>{b.setAttribute('aria-pressed',String(k===i));scenes[k].hidden=k!==i})
   el.querySelector('.commentary').innerHTML=lines(p.shows[i].lines)
 })
}
function cassette(p){
 const reel='<i class="reel"></i>'
 const art=`<div class="cassette" aria-hidden="true"><div class="sleeve"><b>A</b>${p.label}${heart}
 <div class="spools">${reel}<span></span>${reel}</div></div><i></i></div>`
 const cues=p.cuts.map(([name,time],i)=>`<button data-cue="${i}" aria-pressed="${i===0}" aria-label="Слухати запис ${i+1}, ${name}, ${time}"><b>${pad(i+1)}</b>${name}</button>`).join('')
 return columns(`${stamp(p.date)}${heading(p.title)}<div class="banter">${lines(p.lines)}${lines(p.extra)}</div>`,
 `<div class="deck">${art}${audioPlayer('zara')}<div class="cues" role="group" aria-label="Перемотати до голосового">${cues}</div>
 <button class="lyric" aria-expanded="false">А що було далі? ${arrow}</button></div>`)
}
let tapeFile
function setupTape(el,p){
 const audio=el.querySelector('audio'),play=el.querySelector('.play'),keys=el.querySelectorAll('[data-cue]'),more=el.querySelector('.lyric')
 const [first,last]=el.querySelectorAll('.banter .lines')
 const timing=waves.zara.starts
 // Chromium скидає перемотку на початок на серверах без HTTP Range.
 // У WebKit залишаємо звичайний MP3, який він читає напряму.
 if(window.chrome&&location.protocol!=='file:'){
   const lock=value=>{play.disabled=value;keys.forEach(key=>key.disabled=value)}
   lock(true)
   const original=audio.src
   tapeFile??=fetch(original).then(r=>{
     if(!r.ok)throw new Error('MP3')
     return r.blob()
   }).then(blob=>URL.createObjectURL(blob))
   tapeFile.then(src=>{
     audio.addEventListener('error',()=>{audio.src=original},{once:true})
     audio.src=src
   }).catch(()=>{tapeFile=null}).finally(()=>lock(false))
 }
 function ending(on){
   first.hidden=on;last.hidden=!on
   more.setAttribute('aria-expanded',String(on))
   more.firstChild.nodeValue=on?'До перших секунд ':'А що було далі? '
 }
 ending(false)
 more.onclick=()=>ending(last.hidden)
 let selected=0
 function now(){
   const index=timing.reduce((a,t,i)=>audio.currentTime+.02>=t?i:a,0)
   if(selected===index)return
   selected=index
   keys.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
   if(index===4||index===0)ending(index===4)
 }
 keys.forEach((button,i)=>button.onclick=()=>{
   const seek=()=>{audio.currentTime=timing[i];now()}
   if(audio.readyState)seek()
   else audio.onloadedmetadata=()=>{audio.onloadedmetadata=null;seek()}
   if(audio.paused)play.click()
 })
 audio.addEventListener('timeupdate',now)

}
function goodnight(p){
 return columns(`${stamp(p.date)}${heading(p.title)}${lines(p.lines)}`,
 `<div class="memo"><p>Солодких снів</p><canvas width="960" height="374" aria-label="Поле для малюнка. Можна додати серце кнопкою нижче."></canvas>
 <span>намалюй сердечко тут</span></div>
 <div class="inkTools"><button class="autograph">${heart} Додати серце</button><button class="erase" disabled>Стерти</button></div>
 <div class="response" hidden>${lines(p.extra)}</div>`)
}
function setupInk(el){
 const c=el.querySelector('canvas'),ctx=c.getContext('2d'),hint=el.querySelector('.memo span')
 const auto=el.querySelector('.autograph'),reset=el.querySelector('.erase'),reply=el.querySelector('.response')
 ctx.lineWidth=12;ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle='#bc244d'
 let pointer=null,count=0
 function finish(){
   pointer=null;hint.hidden=true;reset.disabled=false
   if(!reply.hidden)return
   reply.hidden=false
   statusLine.textContent='21:31. Ми з дейзіком дуже скучаєм. І чекаєм тебе. Загорілу. Дома. Скоро буду.'
 }
 function point(e){
   const r=c.getBoundingClientRect()
   return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]
 }
 c.onpointerdown=e=>{
   if(pointer!==null||e.button!==0)return
   pointer=e.pointerId;c.setPointerCapture(pointer);hint.hidden=true
   const [x,y]=point(e)
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.1,y);ctx.stroke()
 }
 c.onpointermove=e=>{
   if(pointer!==e.pointerId)return
   ctx.lineTo(...point(e));ctx.stroke()
 }
 c.onpointerup=c.onpointercancel=e=>{if(pointer===e.pointerId)finish()}
 reset.onclick=()=>{
   ctx.clearRect(0,0,c.width,c.height);count=0
   hint.hidden=false;reset.disabled=true
   auto.focus({preventScroll:true})
 }
 auto.onclick=()=>{
   const [x,y,r,s]=[[465,185,-.16,2.9],[160,128,-.3,1.95],[783,201,.28,2.42],[272,292,.18,1.3],[674,80,-.21,1.12]][count%5]
   ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s,s);ctx.translate(-54,-46)
   ctx.lineWidth=5;ctx.stroke(new Path2D(auto.querySelector('path').getAttribute('d')))
   ctx.restore();count++
   const first=reply.hidden
   finish()
   if(first)reply.scrollIntoView({block:'nearest'})
 }
}
function bonusCard(type,p){
 const wild=type==='wild'
 const front=`<button class="postcard" aria-label="Перевернути листівку" aria-pressed="false"><span class="cardFaces">
 <span class="drawing"><img src="assets/quiet.webp" alt="Малюнок. Ми втрьох на дивані"></span>
 <span class="selfie" aria-hidden="true"><img src="assets/quiet.webp" alt="${photos.quiet}"></span></span>
 <span class="turn">Перевернути ${arrow}</span></button>`
 return `<dialog class="bonus ${type}" aria-label="${wild?'Продовження фотосесії':'Листівка під подушкою'}"><div class="bonusBody">
 <div class="bonusHead">${stamp(wild?'8 травня':p.ps)}<button class="round dismiss" aria-label="Закрити"><svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
 ${wild?'<img class="forest" src="assets/wild.webp" alt="'+photos.wild+'">':front}
 <div class="dedication">${lines(p.extra)}${wild?'':'<canvas class="signature" width="960" height="374" aria-hidden="true"></canvas>'}</div>
 </div></dialog>`
}
function setupBonus(el){
 const modal=el.querySelector('.bonus'),card=modal.querySelector('.postcard')
 el.querySelector('[data-bonus]').onclick=()=>{
   if(card){
     const target=modal.querySelector('.signature'),pen=$('.memo canvas')
     target.hidden=!pen||$('.erase').disabled
     if(!target.hidden){
       const ctx=target.getContext('2d')
       ctx.clearRect(0,0,target.width,target.height)
       ctx.drawImage(pen,0,0)
     }
   }
   modal.showModal()
   modal.scrollTop=0
 }
 modal.querySelector('.dismiss').onclick=()=>modal.close()
 modal.onclick=e=>{if(e.target===modal)modal.close()}
 if(card)card.onclick=()=>{
   const back=card.classList.toggle('back')
   card.setAttribute('aria-pressed',String(back))
   card.querySelector('.turn').firstChild.nodeValue=back?'До малюнка ':'Перевернути '
   card.querySelector('.drawing').setAttribute('aria-hidden',String(back))
   card.querySelector('.selfie').setAttribute('aria-hidden',String(!back))
   statusLine.textContent=back?photos.quiet:'Малюнок. Ми втрьох на дивані.'
 }
}
