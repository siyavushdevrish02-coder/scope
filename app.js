const $=s=>document.querySelector(s)
const langs=['ru','en','kk']
let language='ru', saved=new Set()
try {
 const state=JSON.parse(localStorage.getItem('scope.atlas')||'{}')
 if(langs.includes(state.lang))language=state.lang
 saved=new Set(state.saved||[])
}catch{}
let L,category=-1,onlySaved=false,current=null,tab=0,stopMovie=()=>{}
const T=str=>str.split('|')[L]
const strings={
 home:'Библиотека|Library|Кітапхана',saved:'Закладки|Bookmarks|Бетбелгілер',
 first:'Что изучим|What will we|Бүгін нені',second:'сегодня?|explore today?|зерттейміз?',
 random:'Случайная тема|Random topic|Кездейсоқ тақырып',drag:'Вращай глобус|Drag to rotate|Глобусты айналдыр',
 lab:'Эксперимент с лентой|Feed experiment|Лента тәжірибесі',mag:'Журнал|Journal|Журнал',about:'Источники|Sources|Дереккөздер',
 search:'Найди тему или задай вопрос|Find a topic or ask a question|Тақырып ізде немесе сұрақ қой',
 back:'Все разделы|All subjects|Барлық бөлімдер',close:'Закрыть|Close|Жабу',
 title:'Разделы|Subjects|Бөлімдер',brief:'Кратко|In brief|Қысқаша',article:'Статья|Article|Мақала',movie:'Видео|Video|Бейне',
 open:'Открыть тему|Open topic|Тақырыпты ашу',more:'По теме|Related topics|Ұқсас тақырыптар',
 empty:'Здесь появятся твои закладки.|Your saved topics will appear here.|Сақталған тақырыптар осында көрінеді.',
 missing:'Не нашёл подходящую тему. Попробуй другие слова.|No match yet. Try another phrase.|Тақырып табылмады. Басқа сөзбен іздеп көр.',
 ai:'Задай вопрос по 126 темам. Я подберу объяснение из библиотеки и покажу источник.|Ask about the 126 topics. I’ll find an explanation in the library and show the source.|126 тақырып бойынша сұрақ қой. Кітапханадан түсіндірме мен дереккөзді табамын.',
 note:'Локальная модель поиска. Ответы из статей Scope.|Local retrieval model. Answers come from Scope articles.|Жергілікті іздеу моделі. Жауаптар Scope мақалаларынан алынады.',
 add:'Сохранить|Bookmark|Сақтау',remove:'Удалить закладку|Remove bookmark|Бетбелгіні өшіру',
 wiki:'Авторы Википедии · адаптированный фрагмент|Wikipedia contributors · adapted excerpt|Уикипедия авторлары · өңделген үзінді',
 detail:'Подробнее на YouTube|Explore on YouTube|YouTube-та толығырақ',
 question:'Спроси о любой теме|Ask about a topic|Сұрақ қой',
 full:'Читать статью|Read article|Мақаланы оқу',results:'Результаты поиска|Search results|Іздеу нәтижелері'
}
const tr=k=>T(strings[k])
const categories=['Технологии|Technology|Технология','Живая природа|Life sciences|Тірі табиғат','История|History|Тарих','Физика|Physics|Физика','Планета Земля|Planet Earth|Жер ғаламшары','Искусство|Art & culture|Өнер','Математика|Mathematics|Математика','Психология|Psychology|Психология','Экономика|Economics|Экономика']
const dayCount=categories.length
categories.push(...nightSections)
const inCatalog=i=>(i>=dayCount)===isNight()
const isNight=()=>document.documentElement.dataset.theme==='night'
let moonPhase=0
function phaseLabel(){
 const phases=['Растущая Луна|Waxing Moon|Өсіп келе жатқан Ай','Первая четверть|First quarter|Алғашқы ширек','Серп Луны|Crescent Moon|Ай орағы','Полнолуние|Full Moon|Толған Ай']
 $('#phase span').style.boxShadow='inset '+[5,9,13,0][moonPhase]+'px 0 #202f4b'
 $('#phase b').textContent=T(phases[moonPhase])
 $('#phase').title=T('Сменить фазу|Change phase|Фазаны ауыстыру')
 $('#phase').setAttribute('aria-label',$('#phase').title+' · '+$('#phase b').textContent)
}
$('#phase').onclick=()=>{
 moonPhase=(moonPhase+3)%4
 phaseLabel()
 window.dispatchEvent(new Event('scope-phase'))
}
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`
const cover=i=>`<img alt="" class="cover" src="${i}.jpg">`
function folio(x){
 const index=library.filter(item=>item.cat===x.cat&&item.id<=x.id).length
 return String(index).padStart(2,'0')
}
function labelTheme(){
 const night=document.documentElement.dataset.theme==='night'
 const label=night?T('Включить светлую тему|Switch to light mode|Жарық режимге өту'):T('Включить ночную тему|Switch to night mode|Түнгі режимге өту')
 $('#theme').title=label
 $('#theme').setAttribute('aria-label',label)
}
$('#theme').onclick=()=>{
 const root=document.documentElement
 root.dataset.theme=root.dataset.theme==='night'?'day':'night'
 try{localStorage.setItem('scope.appearance',root.dataset.theme)}catch{}
 category=-1
 $('#q').value=''
 translate()
 window.dispatchEvent(new Event('scope-theme'))
}
for(let i=1;i<=72;i++){
 const star=document.createElement('i')
 star.style.cssText=`left:${(i*73)%101}%;top:${(i*i*13)%97}%;opacity:${.3+(i%6)*.12};animation-delay:-${i%7}s`
 $('#stars').append(star)
}
const title=x=>x.names[L]
const cross=()=>`<button class="close" aria-label="${tr('close')}">${icon('x')}</button>`
const mark=x=>`<button data-save="${x.id}" aria-pressed="${saved.has(x.id)}" aria-label="${tr(saved.has(x.id)?'remove':'add')} · ${title(x)}">${icon('save')}</button>`
function remember(){
 try{localStorage.setItem('scope.atlas',JSON.stringify({lang:language,saved:[...saved]}))}catch{}
}
function translate(){
 L=langs.indexOf(language)
 labelTheme()
 document.documentElement.lang=language
 document.title='Scope · '+tr('home')
 $('#language').value=language
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t))
 for(const id of ['first','second','drag'])$('#'+id).textContent=tr(id)
 phaseLabel()
 if(isNight()){
   $('#first').textContent=T('Что видно|Explore|Түнде не')
   $('#second').textContent=T('ночью?|the night|көрінеді?')
   $('#drag').textContent=T('Вращай Луну|Drag the Moon|Айды айналдыр')
 }
 $('#earth').setAttribute('aria-label',$('#drag').textContent)
 $('#q').placeholder=tr('search')
 $('#q').setAttribute('aria-label',tr('search'))
 $('#searchForm button').setAttribute('aria-label',tr('results'))
 $('#quick').innerHTML=(isNight()?[90,96,99]:[2,46,70]).map(id=>`<button data-topic="${id}">${title(library[id])}</button>`).join('')
 if(!isNight())$('#quick button').textContent=T('Нейросети|Neural networks|Нейрондық желі')
 render()
}
function render(){
 const value=$('#q').value.trim()
 const browse=category===-1&&!onlySaved&&!value
 $('#count').textContent=saved.size||''
 $('#home').classList.toggle('active',!onlySaved)
 $('#saved').classList.toggle('active',onlySaved)
 $('#categories').hidden=!browse
 const order=categories.map((_,i)=>i).filter(inCatalog)

 $('#categories').innerHTML=browse?order.map(i=>`<button class="area c${i}" data-cat="${i}">
 <strong>${T(categories[i])}</strong><span>${i<dayCount?'10 '+T('тем|topics|тақырып'):'4 '+T('темы|topics|тақырып')}</span>${icon('arrow')}${cover(i)}</button>`).join(''):''
 $('#title').innerHTML=(browse?'':`<button class="back" data-cat="-1" aria-label="${tr('back')}">${icon('arrow')}</button>`)+(value?tr('results'):onlySaved?tr('saved'):browse?tr('title'):T(categories[category]))
 let items=library.filter(x=>onlySaved?saved.has(x.id):inCatalog(x.cat)&&(category<0||x.cat===category))
 if(value){
   items=nearest(value).filter(([x,s])=>items.includes(x)&&(s>=.25||x.names.some(n=>normalize(n).includes(normalize(value))))).map(([x])=>x)
 }
 $('#random').disabled=!items.length
 $('#random').onclick=()=>openTopic(items[Math.floor(Math.random()*items.length)])
 $('#list').innerHTML=browse?'':items.length?items.map(x=>`<article class="result c${x.cat}">
  <button data-topic="${x.id}"><i class="folio" aria-hidden="true">${folio(x)}</i><span>${category<0?`<small>${T(categories[x.cat])}</small>`:''}<strong>${title(x)}</strong><span>${x.brief[L]}</span></span></button>${mark(x)}</article>`).join(''):`<p>${tr(onlySaved&&!saved.size?'empty':'missing')}</p>`
}
function showCategory(n,bookmarks=false){
 category=n;onlySaved=bookmarks;$('#q').value='';render()
 if(n>=0||bookmarks)$('#catalog').scrollIntoView({block:'start'})
 else window.scrollTo(0,0)
}
function openTopic(x,section=0){
 current=x;tab=section
 const dialog=$('#topic')
 stopMovie()
 const article=x.articles[language]
 const related=library.filter(y=>y.cat===x.cat&&y!==x)
 const at=related.findIndex(y=>y.id>x.id)
 const links=related.concat(related).slice(Math.max(0,at),Math.max(0,at)+3)
 dialog.innerHTML=`<div class="topicHead c${x.cat}"><small>${T(categories[x.cat])} &nbsp; / &nbsp; ${folio(x)}</small>
  <h2>${title(x)}</h2>${mark(x)}${cross()}</div>
  <div class="tabs">${['brief','article','movie'].map((key,i)=>`<button data-tab="${i}" aria-pressed="${tab===i}">${tr(key)}</button>`).join('')}</div>
  <section class="reading"></section>
  <div class="related"><b>${tr('more')}</b>${links.map(y=>`<button data-topic="${y.id}">${title(y)}</button>`).join('')}</div>`
 const body=$('.reading')
 if(!section){
   body.innerHTML=`<p class="plain">${x.brief[L]}</p><div class="buttons"><button class="dark" data-tab="1">${tr('full')} ${icon('arrow')}</button><button data-ask="${x.id}">${icon('star')} Scope AI</button></div>`
 } else if(section===1){
   for(const text of article.body.split('\n')){
     const p=document.createElement('p');p.textContent=text;body.append(p)
   }
   const credit=document.createElement('small')
   credit.innerHTML=article.url?`<a target="_blank" rel="noopener noreferrer" href="${article.url}">${tr('wiki')} ↗</a> · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>`:'Scope'
   body.append(credit)
 } else film(x,body)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
// У каждой темы свой рисунок. При перемотке он зависит только от времени кадра.
function drawLines(canvas,id,t){
 const ctx=canvas.getContext('2d')
 const phase=id*1.61+t*.34
 ctx.clearRect(0,0,960,480)
 ctx.lineWidth=1.5
 for(let i=0;i<55;i++){
   const y=i*6
   ctx.strokeStyle=`hsla(${(id*43+i)%360},53%,73%,.72)`
   ctx.beginPath()
   ctx.moveTo(-4,y+65)
   ctx.bezierCurveTo(260,y+230*Math.sin(phase+i*.055),470,y-190*Math.cos(phase+i*.08),620,y+52*Math.sin(phase+i*.09))
   ctx.bezierCurveTo(760,y+110*Math.sin(phase+i*.07),830,y-180*Math.sin(phase+i*.04),965,y+50)
   ctx.stroke()
 }
}
function film(x,body){
 const demo=diagrams.has(x.id)
 body.innerHTML=`<div class="reel c${x.cat}"><div class="filmInner${demo?'':' lineFilm'}"><canvas width="${demo?480:960}" height="480" aria-hidden="true"></canvas><b></b></div>
 <div class="controls"><button></button><input type="range" min="0" max="18" step="0.1" value="0" aria-label="${T('Перемотка|Seek|Уақыт')}"><small></small></div></div>
 ${films[x.id]?`<a class="youtube"  target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${films[x.id]}"><span>▶</span>${tr('detail')} ↗</a><small class="original-title"></small>`:''}`
 if(films[x.id])$('.original-title').textContent=filmTitles[x.id]
 const screen=$('.filmInner canvas')
 const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!demo&&!animate)drawLines(screen,x.id,0)
 const play=$('.controls button'), seek=$('.controls input'), time=$('.controls small'), line=$('.filmInner b')
 const words=x.brief[L].split(' ')
 let cut=Math.ceil(words.length/2)
 const split=words.findIndex((v,i)=>i>=words.length*.18&&i<words.length*.74&&/[.!?]$/.test(v))
 if(split>=0)cut=split+1
 else {
   const clause=words.findIndex((v,i)=>i>=words.length*.27&&i<words.length*.66&&/[,—]$/.test(v))
   if(clause>=0)cut=clause+1
 }
 const slides=[title(x),words.slice(0,cut).join(' '),words.slice(cut).join(' ')]
 const transition=3+15*cut/words.length
 let elapsed=0,active=false,start=0,frame,last=-1
 function paint(){
   const index=elapsed<3?0:elapsed<transition?1:2
   if(index!==last){
    line.textContent=slides[index]
    line.className=index===0?'big':''
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)line.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:360})
    last=index
   }
   if(demo)motion(screen,x.id,elapsed)
   else if(animate) drawLines(screen,x.id,elapsed)
   seek.value=elapsed
   time.textContent='0:'+String(Math.floor(elapsed)).padStart(2,'0')+' / 0:18'
 }
 function run(now){
   elapsed=Math.min(18,Math.max(0,(now-start)/1000))
   paint()
   if(elapsed>=18)set(false)
   else frame=requestAnimationFrame(run)
 }
 function set(on){
  cancelAnimationFrame(frame);active=on
  if(active&&elapsed>=18)elapsed=0
  start=performance.now()-elapsed*1000
  play.textContent=active?'Ⅱ':elapsed>=18?'↺':'▶'
  play.setAttribute('aria-label',active?T('Пауза|Pause|Үзіліс'):T('Смотреть|Play|Көру'))
  paint()
  if(active)frame=requestAnimationFrame(run)
 }
 play.onclick=()=>set(!active)
 seek.oninput=()=>{elapsed=+seek.value;set(active&&elapsed<18)}
 stopMovie=()=>cancelAnimationFrame(frame)
 set(!matchMedia('(prefers-reduced-motion: reduce)').matches)
}
function ask(x){
 const dialog=$('#assistant')
 dialog.innerHTML=`${cross()}<h2>${icon('star')} Scope AI</h2><p>${tr('ai')}</p>
 <form id="aiForm"><input maxlength="180" required placeholder="${tr('question')}" aria-label="${tr('question')}"><button aria-label="OK">${icon('arrow')}</button></form>
 <div id="answer" aria-live="polite"></div><small>${tr('note')}</small>`
 const input=$('#aiForm input')
 function answer(value,context){
   const results=nearest(value)
   const [best,score]=context?[context,1]:results[0]
   const box=$('#answer')
   if(score<.23){
     box.innerHTML=`<p>${tr('missing')}</p>`
     return
   }
   box.innerHTML=`<b>${title(best)}</b><p>${best.brief[L]}</p>
   <button data-reply="${best.id}">${tr('full')} ↗</button>`
   const quote=evidence(best,value,language)
   if(quote) {
     const span=document.createElement('blockquote')
     span.textContent=quote
     box.querySelector('p').after(span)
   }
   for(const [item,confidence] of results.slice(1,3))if(confidence>.22&&item.id!==best.id)box.innerHTML+=`<button data-reply="${item.id}">${title(item)} ↗</button>`
 }
 $('#aiForm').onsubmit=e=>{e.preventDefault();answer(input.value)}
 if(x){
   input.placeholder=title(x)
   const find=$('#aiForm').onsubmit
   $('#aiForm').onsubmit=e=>{
     e.preventDefault()
     const q=input.value.trim()
     if(evidence(x,q,language)) answer(q,x)
     else find(e)
   }
   answer(title(x))
 }
 else $('#answer').innerHTML=(isNight()?[90,102,121].map(i=>title(library[i])):[T('Как работает нейросеть?|How do neural networks work?|Жасанды интеллект деген не?'),T('Почему растут цены?|What is inflation?|Инфляция деген не?'),T('Как образуется радуга?|How does a rainbow form?|Кемпірқосақ деген не?')]).map(s=>`<button data-prompt>${s}</button>`).join('')
 dialog.showModal();input.focus();input.select()
}
$('#q').oninput=()=>{category=-1;onlySaved=false;render()}
$('#searchForm').onsubmit=e=>{e.preventDefault();if($('#q').value.trim())$('#catalog').scrollIntoView()}
$('#language').onchange=e=>{language=e.target.value;remember();translate()}
$('#ask').onclick=()=>ask(null)
$('.brand').onclick=$('#home').onclick=e=>{e.preventDefault();showCategory(-1)}
$('#saved').onclick=e=>{e.preventDefault();showCategory(-1,true)}
$('#topic').onclose=()=>stopMovie()
$('#about').onclick=()=>{
 $('#sources').innerHTML=`${cross()}<h2>${tr('about')}</h2><p>${T('Краткие объяснения и анимированные карточки созданы для Scope. У фрагментов Википедии есть ссылки на оригиналы и лицензию. Внешние видео открываются на YouTube.|Briefs and animated cards were created for Scope. Wikipedia excerpts link to the original articles and their license. External videos open on YouTube.|Қысқаша түсіндірмелер мен анимациялар Scope үшін әзірленді. Уикипедия үзінділерінде дереккөз бен лицензия көрсетілген. Сыртқы видеолар YouTube-та ашылады.')}</p><a href="https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg" target="_blank" rel="noopener noreferrer">Earth texture · three.js ↗</a>
 <a href="credits.txt" target="_blank" rel="noopener">Unsplash · ${T('Обложки|Covers|Мұқабалар')} ↗</a>
 <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash License ↗</a>
 <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener noreferrer">Moon Map · Solar System Scope (color adjusted) ↗</a>
 <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0 ↗</a>`
 $('#sources').showModal()
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(b.matches('.close'))b.closest('dialog').close()
 if(d.cat!==undefined)showCategory(+d.cat)
 if(d.topic!==undefined)openTopic(library[+d.topic])
 if(d.tab!==undefined){openTopic(current,+d.tab);$('.tabs [aria-pressed=true]').focus({preventScroll:true})}
 if(d.ask!==undefined)ask(library[+d.ask])
 if(d.prompt!==undefined){$('#aiForm input').value=b.textContent;$('#aiForm').requestSubmit()}
 if(d.reply!==undefined){$('#assistant').close();openTopic(library[+d.reply],1)}
 if(d.save!==undefined){
  const x=library[+d.save]
  if(saved.has(x.id))saved.delete(x.id);else saved.add(x.id)
  remember();render()
  if($('#topic').open)$('#topic [data-save]').outerHTML=mark(x)
 }
})
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{
 if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}
})
translate()
globe($('#earth'))
