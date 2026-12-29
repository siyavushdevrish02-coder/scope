const $ = selector => document.querySelector(selector)
const make = (tag, value='', cls='') => {
  const node = document.createElement(tag)
  node.textContent = value
  node.className = cls
  return node
}
let lang = 'ru', weights = {...defaults}, data = catalog, expanded = true
let left, right, t
const mix = $('#mix')
const modal = $('dialog')
try { lang = localStorage.getItem('scope.lab.language') || lang } catch {}
if (!Object.keys(labels).includes(lang)) lang = 'ru'
const nameOf = item => item[lang] ?? item.title
const fmt = n => Number(n.toFixed(1)).toLocaleString(locales[lang])
function updateTrack(input) {
  input.style.setProperty('--fill',input.value+'%')
  input.previousElementSibling.querySelector('output').textContent = input.value
}
function setup() {
  t = labels[lang]
  document.documentElement.lang = lang
  document.title = 'Scope · '+t.title
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t[el.dataset.t])
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed',el.dataset.lang===lang))
  $('.journal').href = 'magazine.html?lang='+lang
  $('#sliders').replaceChildren()
  for (const key of Object.keys(weights)) {
    const group = make('div')
    group.style.setProperty('--color', colors[key])
    const label = make('label',topics[key][lang])
    label.htmlFor = key
    label.append(make('output'))
    const input = make('input')
    input.id = key
    input.type = 'range'
    input.value = weights[key]
    input.oninput = () => {weights[key]=+input.value; updateTrack(input); render()}
    group.append(label,input)
    $('#sliders').append(group)
    updateTrack(input)
  }
  render()
}
function render() {
  updateTrack(mix)
  left = rank(data,weights,0)
  right = rank(data,weights,+mix.value)
  const a=evaluate(left), b=evaluate(right)
  const metrics = $('#metrics')
  metrics.replaceChildren()
  function metric(label,from,to) {
    const div=make('div')
    div.append(make('span',label),make('strong',from),make('i','→'),make('strong',to))
    metrics.append(div)
  }
  metric(t.coverage,a.coverage,b.coverage)
  metric(t.concentration,fmt(a.concentration*100)+'%',fmt(b.concentration*100)+'%')
  metric(t.relevance,fmt(a.relevance),fmt(b.relevance))
  $('#source').textContent = data===catalog?t.source:t.custom+' · '+data.length
  $('#export').disabled = !left.length
  const chart=$('#chart')
  chart.replaceChildren()
  $('#more').hidden=left.length<=5
  $('#more').textContent=expanded?t.top:t.all
  if (!left.length) {chart.append(make('p',t.none));return}
  const count=expanded?left.length:Math.min(5,left.length)
  const ns='http://www.w3.org/2000/svg'
  const svg=document.createElementNS(ns,'svg')
  svg.setAttribute('viewBox','0 0 300 '+count*50)
  svg.setAttribute('preserveAspectRatio','none')
  svg.setAttribute('aria-hidden','true')
  chart.append(svg)
  function row(item,j,side) {
    const node=make('button','',side)
    node.style.gridRow=j+1
    node.style.setProperty('--color',colors[item.topic])
    node.dataset.id=item.id
    node.title = nameOf(item)+' · '+topics[item.topic][lang]
    node.append(make('span',j+1,'number'),make('span',nameOf(item),'name'))
    const delta=left.findIndex(x=>x.id===item.id)-j
    if(side==='end') node.append(make('small',delta? (delta>0?'↑':'↓')+Math.abs(delta):'–',delta>0?'up':''))
    node.onclick=()=>detail(item.id)
    node.onmouseenter=node.onfocus=()=>highlight(item.id)
    node.onmouseleave=node.onblur=()=>highlight('')
    chart.append(node)
  }
  function highlight(id) {
    chart.querySelectorAll('[data-id]').forEach(el=>el.classList.toggle('dim',!!id&&el.dataset.id!==id))
  }
  left.forEach((item,i)=>{
    const j=right.findIndex(x=>x.id===item.id)
    if(i<count) row(item,i,'start')
    if(j<count) row(right[j],j,'end')
    if(i>=count&&j>=count)return
    const path=document.createElementNS(ns,'path')
    const y=i*50+25, z=j*50+25
    path.setAttribute('d',`M0 ${y} C132 ${y} 168 ${z} 300 ${z}`)
    path.setAttribute('stroke',colors[item.topic])
    path.dataset.id=item.id
    svg.append(path)
  })
}
function info(title,...children) {
  $('#info').replaceChildren(make('h2',title),...children)
  $('#close').setAttribute('aria-label',t.close)
  modal.showModal()
  modal.scrollTop=0
}
function detail(id) {
  const item=right.find(x=>x.id===id)
  const i=left.findIndex(x=>x.id===id),j=right.indexOf(item)
  const stats=make('dl')
  for(const [key,value] of [[t.topic,topics[item.topic][lang]],[t.position,(i+1)+' → '+(j+1)],[t.base,weights[item.topic]+' × '+item.match+' / 100 = '+fmt(item.relevance)],[t.prior,item.prior],[t.score,fmt(item.score)]]){
    stats.append(make('dt',key),make('dd',value))
  }
  const formula=make('p',fmt(item.relevance)+' / (1 + '+item.prior+' × '+mix.value+' / 50) ≈ '+fmt(item.score),'equation')
  const note=make('p',t.explain+' '+fmt(item.relevance)+' '+t.points)
  info(nameOf(item),stats,note,formula)
  if(data===catalog) {
    const link=make('a',t.read+' ↗')
    link.href='magazine.html?lang='+lang+'&read='+id
    $('#info').append(link)
  }
}
function download(rows,name) {
  const text=rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')
  const a=make('a')
  a.download=name+'.csv'
  a.href=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/csv;charset=utf-8'}))
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function parseCSV(raw) {
  const rows=raw.replace(/^\uFEFF/,'').trim().split(/\r?\n/).map(line=>{
    const parts=line.match(/(?:"(?:[^"]|"")*"|[^",]+)(?=,|$)/g)
    if(!parts||parts.length!==3||parts.join(',')!==line)throw Error()
    return parts.map(s=>s.replace(/^"|"$/g,'').replaceAll('""','"').trim())
  })
  if(rows.shift().join(',')!=='title,topic,match'||rows.length<5||rows.length>50)throw Error()
  return rows.map(([title,topic,match],i)=>{
    if(!title||title.length>130||/^[=+@\-]/.test(title)||!Object.hasOwn(defaults,topic)||!/^\d{1,3}$/.test(match)||+match>100)throw Error()
    return {id:'row'+i,title,topic,match:+match}
  })
}
$('#upload').onclick=()=>{
  const file=make('input'), sample=make('button',t.sample), status=make('p')
  file.type='file'; file.accept='.csv'
  status.setAttribute('role','alert')
  sample.onclick=()=>download([['title','topic','match'],...catalog.map(x=>[x[lang],x.topic,x.match])],'scope-sample')
  file.onchange=async()=>{
    const f=file.files[0]
    if(!f)return
    try {
      if(f.size>50000)throw Error()
      const items=parseCSV(await f.text())
      if(!file.isConnected||!modal.open)return
      data=items; expanded=true; modal.close(); render()
    } catch {status.textContent=t.error; file.value=''}
  }
  info(t.preview,make('p',t.files),sample,file,status)
}
$('#export').onclick=()=>download([['title','topic','match','interest','diversity','before','after','prior','score'],...right.map((x,j)=>[nameOf(x),x.topic,x.match,weights[x.topic],mix.value,left.findIndex(a=>a.id===x.id)+1,j+1,x.prior,x.score.toFixed(3)])],'scope-results')
$('#method').onclick=()=>info(t.what,make('p',t.how),make('p',t.rule),make('p',t.formula,'equation'),make('p',t.limits))
$('#close').onclick=()=>modal.close()
$('#more').onclick=()=>{expanded=!expanded;render()}
$('#reset').onclick=()=>{weights={...defaults};data=catalog;mix.value=75;expanded=true;setup()}
$('#example').onclick=()=>{weights={...defaults,tech:55,music:100};mix.value=90;data=catalog;setup();window.scrollTo(0,0)}
mix.oninput=render
document.querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>{
  lang=el.dataset.lang
  try {localStorage.setItem('scope.lab.language',lang)}catch{}
  setup()
})
setup()
