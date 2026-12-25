const $ = s=>document.querySelector(s)
const arrow = '<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M2 12h27M19 2l10 10-10 10"/></svg>'
const heart = `<svg class="heart" viewBox="0 0 109 92" aria-hidden="true"><path d="M48 85C40 72 -9 20 10 11Q26 1 48 40C76 -4 109 -6 100 22C95 43 60 69 49 84L43 75M49 75Q76 43 85 28"/></svg>`
const rays = `<svg class="rays" viewBox="0 0 100 100" aria-hidden="true"><path d="M11 60Q17 34 16 12M36 67Q55 43 69 24M51 86Q74 78 91 79"/></svg>`
const curve = `<svg viewBox="0 0 210 33" aria-hidden="true" class="curve"><path d="M5 25Q67 4 200 9Q120 12 65 26"/></svg>`
const book = $('#book'), menu = $('#menu'), zoom = $('#lightbox')
const pad = v=>String(v).padStart(2,'0')
const stamp = t=>`<p class="stamp">${t}</p>`
const heading = (t)=>`<h1>${t}</h1>`
const large = (t)=>`<p class="note">${t}</p>`
const columns=(left,right)=>`<div class="columns"><div>${left}</div><div>${right}</div></div>`
const action = (label,attr='data-next')=>`<button class="pill" ${attr}>${label} ${arrow}</button>`
const frame = (key,cap,decor='')=>`<figure class="photo ${key}"><button data-zoom="${key}" aria-label="Збільшити фото. ${photos[key]}"><img src="assets/${key}.webp" alt="${photos[key]}" draggable="false"></button><figcaption>${cap}</figcaption>${decor}</figure>`
const sticker = `<svg viewBox="235 210 1140 1040" class="sticker" role="img" aria-label="Дейзі з величезними вухами"><defs>
<path id="cut" d="M350 708Q355 640 386 589C331 468 306 338 310 270Q430 274 644 574Q738 566 823 600C963 431 1143 301 1215 318Q1300 355 1293 535Q1284 735 1180 844L1091 915Q1049 1074 830 1137L657 1182Q500 1194 459 1109L382 961Q337 852 350 708Z"/>
<clipPath id="trim"><use href="#cut"/></clipPath></defs>
<use href="#cut" stroke="#fff9ea" fill="#fff9ea" stroke-width="86" stroke-linejoin="round"/>
<image href="assets/ears.webp" width="2560" height="1920" clip-path="url(#trim)"/></svg>`
function audioPlayer(key,at=''){
  const {duration,bars}=waves[key],[who,description]=voices[key]
  return `<div class="voice" data-key="${key}">
  <div class="player">
    <button class="play round" aria-label="Слухати голосове, ${who} ${at}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="start" d="M6 3v18l15-9Z"/><path class="pause" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg></button>
    <div class="sound"><div class="sound-info">${who} ${at} <span>0:${pad(duration)}</span></div>
    <div class="wave" aria-hidden="true">${bars.map(h=>`<i style="height:${h/34*100}%"></i>`).join('')}</div></div>
    <details><summary>Переказ<span class="sr"> голосового</span></summary><div>${description}</div></details>
  </div><audio preload="none" src="assets/${key}.mp3"></audio>
  </div>`
}
function lines(rows){
  return `<div class="lines">${rows.map(([tag,...text])=>{
    if(tag==='audio')return audioPlayer(...text)
    if(tag==='note')return `<p class="aside">${text[0]}</p>`
    const [who,time]=tag.split(' ')
    return `<div class="entry ${who==='Ш'?'s':'n'}"><small>${who==='Ш'?'Шурік':'Наська'}${time?` <time>${time}</time>`:''}</small><blockquote>${text.join('<br>')}</blockquote></div>`
  }).join('')}</div>`
}
function ticket([date,who,q,a,reply,last,after]){
  return `<div class="ticket">${stamp(date)}<small>${who}</small><blockquote>${q}</blockquote><small>${a}</small>
    <div class="scratch"><strong aria-hidden="true">${reply}</strong><canvas width="660" height="180" aria-hidden="true"></canvas></div>
    <button class="reveal">Зітри пальцем або натисни</button>
    <div class="after" hidden><small>${last}</small><blockquote>${after}</blockquote></div>
  </div>`
}
const tulip=`<svg class="tulip" viewBox="0 0 130 194" aria-hidden="true"><path d="M62 86Q52 139 79 185M73 172Q35 149 13 113Q50 118 73 172ZM68 159Q68 123 114 100Q103 139 68 159Z" stroke="#41614d"/><path d="M64 92Q11 84 18 21Q41 28 55 51Q56 23 77 7Q87 34 84 51Q94 37 116 32Q112 90 64 92Z" stroke="#a0274a" fill="#ff98b9"/></svg>`
const mitten=`<svg class="mitten" viewBox="0 0 200 224" aria-hidden="true"><path d="M52 172C46 123 8 8 83 9C139 6 135 91 135 97C170 39 216 89 132 177Z" fill="#86213f"/><path d="M41 174L143 168L149 200L46 210Z" fill="#86213f"/><path d="M55 184l3 16m14-17 2 15m16-17 2 15m15-15 2 14m14-15 2 12M56 109L118 75M60 74L111 113M88 58L85 128M65 61L87 77L106 62M68 125L85 112L102 124M52 89L70 100L66 119M107 65L104 84L123 91" stroke="#ffaec6" stroke-width="5"/></svg>`
function photoStudio(p){
 const [first,caption]=p.shots[0]
 const paw=`<svg viewBox="0 0 60 54" aria-hidden="true"><ellipse cx="9" cy="24" rx="7" ry="10" transform="rotate(-23 9 24)"/><ellipse cx="21" cy="11" rx="7" ry="10"/><ellipse cx="39" cy="11" rx="7" ry="10"/><ellipse cx="51" cy="24" rx="7" ry="10" transform="rotate(23 51 24)"/><path d="M12 46C11 39 21 24 30 24S52 43 47 49Q44 54 34 51Q30 49 24 51Q13 55 12 46Z"/></svg>`
 const seal=`<span class="seal" aria-hidden="true">${paw}Схвалено</span>`
 const strip=p.shots.map(([key,label],i)=>`<button data-shot="${i}" aria-label="Кадр ${i+1}. ${label}" aria-pressed="${!i}"><img src="assets/${key}.webp" alt="" draggable="false"></button>`).join('')
 return `<div class="studioLayout">
  <div class="studioBrief">${stamp(p.date)}${heading(p.title)}${lines(p.lines)}</div>
  <div class="portrait">${frame(first,caption,seal)}</div>
  <div class="studioTools">
    <p id="pickShot">Яку вклеїмо?</p>
    <div class="proofs" role="group" aria-labelledby="pickShot">${strip}</div>
    <button class="pill approve">${paw}<span>Поставити печатку</span></button>
    <button class="wildLink" data-bonus="wild" aria-haspopup="dialog" hidden>А через 4 хвилини… ${arrow}</button>
    ${bonusCard('wild',p)}
  </div></div>`
}
function setupStudio(el,p){
 const shot=el.querySelector('.portrait button'),photo=shot.querySelector('img')
 const strip=el.querySelector('.proofs'),approve=el.querySelector('.approve'),prompt=el.querySelector('#pickShot')
 function mark(accepted){
   el.classList.toggle('printed',accepted)
   el.querySelector('.wildLink').hidden=!accepted
   prompt.textContent=accepted?'«'+p.approval+'»':'Яку вклеїмо?'
   approve.querySelector('span').textContent=accepted?'Зняти печатку':'Поставити печатку'
 }
 mark(false)
 strip.onclick=e=>{
   const btn=e.target.closest('[data-shot]')
   if(!btn||btn.getAttribute('aria-pressed')==='true')return
   strip.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false')
   btn.setAttribute('aria-pressed','true')
   const [key,caption]=p.shots[btn.dataset.shot]
   mark(false)
   shot.dataset.zoom=key
   shot.setAttribute('aria-label','Збільшити фото. '+photos[key])
   photo.src='assets/'+key+'.webp'
   photo.alt=photos[key]
   el.querySelector('figcaption').textContent=caption
   statusLine.textContent=photos[key]
 }
 approve.onclick=()=>{
   const printed=!el.classList.contains('printed')
   mark(printed)
   statusLine.textContent=printed?'Фото схвалено. '+p.approval:'Печатку знято'
 }
}
function missingLine(p){
 const paper=`<div class="list"><small>Шурік <time>21:15</time></small>
   <ol>${p.clues.map((t,i)=>`<li><span>${i+1}.</span>${t||`<span class="blank">? ? ?</span><span class="solution" hidden>${p.list[2].slice(2)}${heart}</span>`}</li>`).join('')}</ol>
 </div>`
 return `<div class="quizLayout">
   <div class="quizIntro">${stamp(p.date)}${heading(p.title)}${large(p.intro)}</div>
   ${paper}
   <div class="quizControls"><div class="guesses" role="group" aria-label="Обери пропущену репліку">
    ${p.choices.map(([t],i)=>`<button data-choice="${i}">${t}</button>`).join('')}
   </div>
   <p class="feedback" role="status"></p>
   <details class="original" hidden><summary>Як було в чаті</summary>
    <blockquote>${p.list.slice(0,3).join('<br>')}</blockquote><blockquote>${p.list[3]}</blockquote>
   </details></div></div>`
}
function setupQuiz(el,p){
 const guesses=el.querySelector('.guesses'),feedback=el.querySelector('.feedback'),original=el.querySelector('.original')
 guesses.onclick=e=>{
   const btn=e.target.closest('[data-choice]')
   if(!btn)return
   const i=Number(btn.dataset.choice),[answer,time]=p.choices[i]
   if(answer!==p.list[2].slice(2)){
     btn.classList.add('later')
     btn.innerHTML=`${answer} <time>${time}</time>`
     feedback.textContent=p.hints[i]+' Спробуй ще.'
     feedback.scrollIntoView({block:'nearest'})
     return
   }
   el.querySelector('.blank').hidden=true
   el.querySelector('.solution').hidden=false
   guesses.hidden=true
   feedback.classList.add('hand')
   feedback.textContent=p.hints[i]
   original.hidden=false
   original.querySelector('summary').focus({preventScroll:true})
   original.scrollIntoView({block:'nearest'})
 }
}
function draw(p){
 const title=heading(p.title), info=p.date?stamp(p.date):'', text=p.lines?lines(p.lines):''
 switch(p.id){
 case 'cover':return `<div class="coverGrid">
   <h1 class="lettering">Мур, ми<span>вивезли</span>${heart}${curve}</h1>
   <div class="collage">${frame('us','Наська + Шурік',rays)}<div class="cat">${sticker}<span>+ Дейзі</span></div></div>
   <div class="intro"><p>${p.intro}</p>${action('Гортати')}</div>
   </div>`
 case 'glove':return columns(info+title+large(p.note)+mitten,text)
 case 'cases':return `${title}<div class="tickets">${p.tickets.map(ticket).join('')}</div>`
 case 'casting':return columns(info+title+text,`<div class="names">${p.names.map(n=>`<span>${n}</span>`).join('')}${action('Хто пройшов?','id="cast" aria-expanded="false"')}</div><div class="winner" hidden>${frame('bag','Дейзі! '+heart)}</div>`)
 case 'parents':case 'move':return columns(info+title+text,frame(...p.photo))
 case 'tv':case 'closet':{
   const closet=p.id==='closet',key=closet?'closet':'tv'
   return columns(info+title+text+`<button class="pill switch" aria-expanded="false" aria-controls="panel-${key}">${p.toggle[0]}</button>`,`
    <div id="panel-${key}" class="interactive"><button class="flip ${key}-flip" aria-label="${p.toggle[0]}">
    <img class="actual" src="assets/${key}.webp" alt="${photos[key]}">
    ${closet?'<span class="door"></span><span class="door right"></span>':`<img class="before" src="assets/label.webp" alt="${photos.label}">`}</button>
    ${closet?`<div class="callback" hidden><small>А ще 12 вересня Наська писала</small>«${p.echo}»</div>`:''}</div>`)
 }
 case 'studio':return photoStudio(p)
 case 'todo':return missingLine(p)
 case 'sport':return sportsTV(p)
 case 'tape':return cassette(p)
 case 'ink':return goodnight(p)
 case 'birthday':return columns(info+title+tulip+lines(p.left),lines(p.right))
 case 'night':case 'bus':case 'home':return columns(info+title+large(p.note),text)
 case 'tired':{
   const strip=['peony1','peony2'].map(k=>`<button data-zoom="${k}" aria-label="Збільшити фото. ${photos[k]}"><img src="assets/${k}.webp" alt="${photos[k]}"></button>`).join('')
   return title+columns(stamp(p.a)+'<div class="strip">'+strip+'</div>'+lines(p.left),stamp(p.b)+lines(p.right))
 }
 case 'shelter':case 'leave':case 'work':
   return title+columns(stamp(p.a)+lines(p.left),stamp(p.b)+lines(p.right))
 case 'words':return columns(stamp(p.period)+title+large(p.note)+`<p class="aside">${p.detail}</p>`,
    `<ul class="stats">${p.words.map(([w,n])=>`<li><span>${w}</span><i style="--ratio:${n/516}"></i><b>${n}</b></li>`).join('')}</ul>
    <div class="family">${stamp('А хто з нас який кіт?')}${lines(p.extra)}</div>`)
 case 'flood':return decemberDinner(p)
 case 'gift':return newYearGift(p)
 case 'end':return `<div class="final">${stamp(p.date+' · Наська')}${title}<p class="hand">${p.note}</p>${frame('sleep','Мур, ми вивезли '+heart)}
   <button class="ps" data-bonus="quiet" aria-haspopup="dialog">Відкрити листівку ${heart}</button>
   <p class="pillow">${p.clue}<span>${p.surprise}</span></p>
   ${action('Ще раз','data-replay')}</div>${bonusCard('quiet',p)}`
 }
}

// Альбом пам’ятає відкриті сюрпризи до натискання «Ще раз».
let current=-1, playing=null
const root=document.body, prev=$('#prev'), next=$('#next'), statusLine=$('#status')
const sections=pages.map((page,i)=>{
 const el=document.createElement('section')
 el.className=page.id
 el.hidden=true
 el.setAttribute('aria-label',`${i+1} з ${pages.length}`)
 book.append(el)
 return el
})
prev.innerHTML=next.innerHTML=arrow
$('#chapters').innerHTML=pages.map((p,i)=>`<button data-page="${i}"><span>${pad(i+1)}</span>${p.title}</button>`).join('')
$('#segments').innerHTML=pages.map(()=>'<i></i>').join('')
function stop(){playing?.pause();playing=null}
const scrollHint=document.createElement('button')
scrollHint.id='more'
scrollHint.innerHTML='Ще нижче '+arrow
scrollHint.hidden=true
$('#segments').after(scrollHint)
scrollHint.onclick=()=>book.scrollBy({top:book.clientHeight*.76,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
function hint(){
 scrollHint.hidden=book.scrollHeight-book.clientHeight-book.scrollTop<42
}
book.addEventListener('scroll',hint,{passive:true})
const resize=new ResizeObserver(hint)
resize.observe(book)
sections.forEach(s=>resize.observe(s))
function go(i){
 if(i<0||i>=pages.length||i===current)return
 stop()
 const page=pages[i],node=sections[i]
 if(!node.childElementCount){
   node.innerHTML=draw(page)
   node.querySelectorAll('.ticket').forEach(scratch)
   node.querySelectorAll('.voice').forEach(setupVoice)
   if(page.id==='studio')setupStudio(node,page)
   if(page.id==='todo')setupQuiz(node,page)
   if(page.id==='sport')setupTV(node,page)
   if(page.id==='tape')setupTape(node,page)
   if(page.id==='ink')setupInk(node)
   if(page.id==='flood'||page.id==='gift')setupDecember(node,page)
   if(node.querySelector('[data-bonus]'))setupBonus(node)
 }
 const initial=current===-1
 root.style.setProperty('--dx',i>current?'18px':'-18px')
 if(!initial)sections[current].hidden=true
 current=i
 root.dataset.color=page.color
 root.dataset.page=page.id
 node.hidden=false
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(root).backgroundColor
 document.title=page.title+' · Наш 2026'
 $('#count').innerHTML=`${pad(i+1)} <span>/ ${pages.length}</span>`
 Array.from($('#segments').children).forEach((b,k)=>b.classList.toggle('read',k<=i))
 $('#chapters [aria-current]')?.removeAttribute('aria-current')
 $(`[data-page="${i}"]`).setAttribute('aria-current','page')
 prev.disabled=i===0
 next.disabled=i===pages.length-1
 book.scrollTop=0
 hint()
 if(!initial){
   book.focus({preventScroll:true})
   statusLine.textContent=`${i+1} з ${pages.length}. ${page.title}`
 }
}
function setupVoice(el){
 const key=el.dataset.key,a=el.querySelector('audio'),btn=el.querySelector('.play'),bars=el.querySelectorAll('i'),time=el.querySelector('.sound-info span')
 const name=btn.getAttribute('aria-label')
 function sync(){
   const active=!a.paused
   btn.classList.toggle('playing',active)
   btn.setAttribute('aria-label',active?'Пауза. '+voices[key][0]:name)
   const pos=a.ended?0:a.currentTime
   const sec=pos?Math.floor(pos):waves[key].duration
   time.textContent='0:'+pad(sec)
   bars.forEach((bar,n)=>bar.classList.toggle('played',n<pos/a.duration*bars.length))
 }
 btn.onclick=()=>{
   if(!a.paused)return a.pause()
   stop()
   playing=a
   a.play().catch(err=>{
     if(err.name!=='AbortError'){
       time.textContent='Помилка аудіо'
       statusLine.textContent='Не вдалося відтворити запис. Доступний переказ.'
     }
   })
 }
 a.onpause=a.onplay=a.ontimeupdate=a.onended=sync
}
function scratch(ticket){
 const c=ticket.querySelector('canvas'),ctx=c.getContext('2d',{willReadFrequently:true}),btn=ticket.querySelector('button'),answer=ticket.querySelector('strong'),reply=ticket.querySelector('.after')
 ctx.fillStyle='#f39ab5'
 ctx.fillRect(0,0,c.width,c.height)
 for(let i=0;i<19000;i++){
   ctx.fillStyle=i%2?'#fff3':'#61102b20'
   ctx.fillRect(Math.random()*660,Math.random()*180,Math.random()*4,Math.random()*3)
 }
 ctx.lineWidth=5
 ctx.strokeStyle='#942844'
 ctx.lineCap='round'
 for(let i=0;i<7;i++){
   ctx.save()
   ctx.translate(55+91*i,90)
   ctx.rotate(i%2?0.16:-.24)
   ctx.beginPath()
   ctx.moveTo(0,25);ctx.bezierCurveTo(-54,-13,-11,-39,0,-9)
   ctx.bezierCurveTo(14,-38,53,-17,0,25)
   ctx.stroke();ctx.restore()
 }
 let last=null
 const reveal=()=>{
   ticket.classList.add('done')
   answer.removeAttribute('aria-hidden')
   const focused=document.activeElement===btn
   reply.hidden=false
   statusLine.textContent=answer.textContent+'. '+reply.querySelector('blockquote').textContent
   btn.hidden=true
   if(focused){answer.tabIndex=-1;answer.focus({preventScroll:true})}
 }
 btn.onclick=reveal
 function clear(e){
   const box=c.getBoundingClientRect(),x=(e.clientX-box.x)*660/box.width,y=(e.clientY-box.y)*180/box.height
   ctx.globalCompositeOperation='destination-out'
   ctx.lineWidth=88
   ctx.beginPath()
   ctx.moveTo(...(last||[x+.1,y]))
   ctx.lineTo(x,y)
   ctx.stroke()
   last=[x,y]
 }
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);clear(e)}
 c.onpointermove=e=>{if(last)clear(e)}
 c.onpointercancel=()=>{last=null}
 c.onpointerup=()=>{
   last=null
   const data=ctx.getImageData(0,0,c.width,c.height).data
   let blank=0
   for(let n=3;n<data.length;n+=68)if(data[n]===0)blank++
   if(blank>data.length/68*.29)reveal()
 }
}
function openMenu(){
 stop()
 menu.showModal()
 $('#chapters [aria-current]').scrollIntoView({block:'nearest'})
}
$('#contents').onclick=openMenu
$('#close').onclick=()=>menu.close()
menu.onclick=e=>{
 const button=e.target.closest('[data-page]')
 if(button){menu.close();go(Number(button.dataset.page))}
 else if(e.target===menu)menu.close()
}
zoom.onclick=()=>zoom.close()
$('#brand').onclick=()=>go(0)
// Перший свайп у грудневих сценах відкриває сюрприз, другий гортає далі.
function advance(){
 const reveal=sections[current].querySelector('[data-unwrap]:not([hidden])')
 if(reveal)reveal.click()
 else go(current+1)
}
prev.onclick=()=>go(current-1)
next.onclick=advance
book.onclick=e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.hasAttribute('data-next'))go(current+1)
 if(btn.hasAttribute('data-replay')){
   stop()
   sections.slice(1).forEach(s=>s.replaceChildren())
   go(0)
 }
 if(btn.id==='cast'){
   $('.names').hidden=true
   $('.winner').hidden=false
   $('.winner button').focus({preventScroll:true})
   statusLine.textContent='Дейзі!'
 }
 if(btn.matches('.switch,.flip')){
   const el=sections[current],sw=el.querySelector('.switch'),flip=el.querySelector('.flip')
   const open=el.classList.toggle('opened')
   sw.textContent=pages[current].toggle[open?1:0]
   sw.setAttribute('aria-expanded',String(open))
   flip.setAttribute('aria-label',sw.textContent)
   const echo=el.querySelector('.callback')
   if(echo)echo.hidden=!open
   if(open&&flip.getBoundingClientRect().bottom>book.getBoundingClientRect().bottom)flip.scrollIntoView({block:'center'})
   statusLine.textContent=photos[open?pages[current].id:'label']
   if(echo&&!open)statusLine.textContent='Шафу зачинено'
 }
 if(btn.dataset.zoom){
   stop()
   const img=zoom.querySelector('img')
   img.src=btn.querySelector('img').src
   img.alt=photos[btn.dataset.zoom]
   zoom.showModal()
 }
}
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='ArrowRight'&&!e.repeat)advance()
 if(e.key==='ArrowLeft')go(current-1)
})
let touch
book.addEventListener('touchstart',e=>{
 touch=e.touches.length===1&&!e.target.closest('canvas,input,audio')?e.touches[0]:null
},{passive:true})
book.addEventListener('touchcancel',()=>touch=null)
book.addEventListener('touchend',e=>{
 if(!touch||window.visualViewport?.scale>1.05)return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.6){
   if(e.cancelable)e.preventDefault()
   if(dx<0)advance()
   else go(current-1)
 }
 touch=null
},{passive:false})
window.addEventListener('pagehide',stop)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
function openSlide(){
 const number=Number(location.hash.slice(1))
 go(Number.isInteger(number)&&number>0&&number<=pages.length?number-1:0)
}
window.addEventListener('hashchange',openSlide)
openSlide()

