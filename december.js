// Окрема груднева приписка до експорту, який закінчується 19-го.
function decemberDinner(p){
 const flake=`<g stroke="#fff3cd" stroke-width="3.3"><path d="M-20 0H20M-10 -17 10 17M10 -17-10 17M-16 -5-11 0-16 5M16 -5 11 0 16 5"/></g>`
 const splash=`<path class="spray" d="M-21 -5q-9 -16 -17 -13M-4 -8l-6 -18M16 -6q6 -12 17 -14" stroke="#19668a" stroke-width="4"/>`
 const stream=`<g><path d="M0 -22C-1 -12 -11 -5 -11 4A11 11 0 0 0 11 4C11 -5 1 -12 0 -22Z" fill="#68c5ec" stroke="#144467" stroke-width="2.7"/><path d="M-6 4q0 4 4 5" stroke="#fbf8e4" stroke-width="3"/></g>`
 const art=`<svg class="kitchen" viewBox="0 0 400 344" aria-hidden="true">
 <defs>
 <g id="twig" stroke="#205449" stroke-width="3.5"><path d="M1 1q45 30 94 41M10 7 10 24M19 12 22 34M32 19 37 40M46 25 52 43M64 33 74 46M18 11 37 10M30 18 54 15M44 24 63 22M59 30 78 29M72 35 88 35"/><g fill="#b93749" stroke="#6e2437" stroke-width="2"><circle cx="31" cy="30" r="6"/><circle cx="19" cy="33" r="5"/><circle cx="29" cy="41" r="5"/></g></g>
 <g id="star" stroke="#653327" stroke-width="2.4" fill="#ffce60"><path d="M0 -28 6 -8 20 -20 11 -3 29 1 9 6 18 22 3 11 -2 29 -7 9 -21 19 -12 3 -29 -1 -10 -6 -20 -23 -4 -11Z"/><circle fill="#fff5de" r="5"/></g>
 </defs>
 <path d="M12 14Q217 8 388 14" stroke-width="4" stroke="#253f56"/>
 <use href="#twig" x="10" y="14"/><use href="#twig" transform="translate(389 14) scale(-1.2 1.15)"/>
 <path d="M326 48v44" stroke="#674334"/><use href="#star" transform="translate(326 118) rotate(9)"/>
 <path d="M88 13Q93 37 110 33Q127 30 128 49Q137 63 141 44Q142 28 159 32Q191 41 207 12Z" fill="#88cce9" stroke="#1b526f" stroke-width="3"/>
 <path d="M108 12q12 15 22 11t24 1m28 0 8-6" stroke="#f3fcff" stroke-width="4"/>
 <g transform="translate(134 57)"><g class="drips">${stream}</g></g>
 <g class="puddle"><path d="M22 308Q24 295 71 291Q57 275 125 274Q187 271 184 284Q241 286 219 305Q205 316 172 313Q149 332 91 315Q34 322 22 308Z" stroke="#275379" stroke-width="3" fill="#73c1e4"/>
 <path d="M54 305l24 -4m13 6h30" stroke="#f6fcff" stroke-width="4"/><g transform="translate(134 292)">${splash}</g></g>
 <g class="saucepan">
 <ellipse cx="143" cy="317" rx="109" ry="12" fill="#325069" opacity=".16" stroke="none"/>
 <g stroke="#452034" stroke-width="4.5">
 <path d="M51 239C-5 209 3 265 51 261M232 237C293 206 278 268 237 260" stroke-width="12" stroke="#5b2331"/>
 <path d="M45 213 54 289Q55 317 141 317T229 289L239 213Z" fill="#be364d"/>
 <path d="M59 267Q146 288 231 266M58 249Q146 269 232 249" stroke="#f68983" stroke-width="3"/>
 <ellipse cx="142" cy="212" rx="102" ry="23" fill="#fff5d3"/>
 <ellipse cx="142" cy="213" rx="91" ry="15" fill="#e1aba2" stroke-width="2"/>
 <ellipse class="caught" cx="142" cy="216" rx="87" ry="12" fill="#75caea" stroke-width="2"/>
 <path d="M63 235l5 24M69 272l1 5" stroke="#ffe6b7" stroke-width="6"/>
 <g transform="translate(143 273)">${flake}</g>
 <g transform="translate(95 269) scale(.64)">${flake}</g><g transform="translate(191 269) scale(.64)">${flake}</g>
 </g></g>
 <g transform="translate(134 213)" class="caught">${splash}<ellipse rx="24" ry="5" stroke="#fff8da" stroke-width="3"/></g>
 </svg>`
 return `<div class="leakLayout">
 <div class="decIntro">${stamp(p.date)}${heading(p.title)}${large(p.intro)}</div>
 ${art}
 <div class="decAction"><button class="pill" data-unwrap>Підставити каструлю</button>
 ${action('Далі','data-next hidden')}</div></div>`
}
function newYearGift(p){
 const cat=$('#brand svg').outerHTML
 return `<div class="giftLayout">
 <div class="decIntro">${stamp(p.date)}${heading(p.title)}${large(p.intro)}</div>
 <div class="parcel">
 <div class="envelope" aria-hidden="true"><span class="stationery"></span><span class="fold"></span>
 <span class="flap"><i></i></span><span class="wax">${cat}</span><span class="forYou">Мусіку ${heart}</span></div>
 <button class="certificate" data-zoom="latina" aria-label="Збільшити. ${photos.latina}" hidden>
 <img src="assets/latina.jpg" width="1320" height="850" alt="${photos.latina}"></button>
 <button class="openLetter" data-unwrap><span class="pill">Відкрити конверт ${arrow}</span></button>
 <a class="saveGift" href="assets/latina.jpg" download="Абонемент на латину.jpg" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Зберегти абонемент</a>
 </div>
 <div class="decAction" hidden>${stamp(p.ps)}${lines(p.extra)}${action('І ще дещо…')}</div></div>`
}
function setupDecember(el,p){
 const btn=el.querySelector('[data-unwrap]'),title=el.querySelector('h1'),intro=el.querySelector('.note')
 btn.onclick=()=>{
   btn.hidden=true
   const gift=p.id==='gift'
   if(gift){
     el.querySelectorAll('.certificate,.saveGift,.decAction').forEach(n=>n.hidden=false)
   }else{
     el.querySelector('.stamp').textContent=p.morning
     el.querySelector('[data-next]').hidden=false
   }
   title.textContent=gift?p.opened:p.punch
   intro.textContent=gift?p.note:p.after
   el.firstElementChild.classList.add('unwrapped')
   statusLine.textContent=title.textContent+' '+intro.textContent
   book.scrollTop=0
   const target=el.querySelector(gift?'.certificate':'[data-next]')
   target.focus({preventScroll:true})
 }
}
