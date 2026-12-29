// Локальная модель ближайших соседей. Один обучающий пример — заголовок,
// объяснение или фраза из статьи, размеченная номером темы.
const normalize = value => value.normalize('NFC').toLowerCase().replaceAll('ё','е').replaceAll('\u0301','').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const stop = new Set(normalize('как что какие почему чем для кто это такое откуда когда зачем работает работает ли мне объясни расскажи про простыми словами what are the how does why explain tell me about деген не қалай кім және бұл неге').split(' '))
const tokenize = text => normalize(text).split(' ').filter(word=>word.length>1&&!stop.has(word))
function features(words){
  const terms = new Set()
  for(const word of words) {
    terms.add(word)
    const padded='_'+word
    for(let i=0;i<=padded.length-3;i++) terms.add('~'+padded.slice(i,i+3))
  }
  return terms
}
const aliases = {
 0:'ии ai жасанды интеллект artificial intelligence',1:'ml обучение моделей',2:'нейросеть нейросети нейронные сети нейросетей deep learning',
 3:'алгоритмы',4:'сеть wifi сайты',7:'cpu процессор компьютера',8:'пиксели экран',10:'растения получают кислород свет листья',
 14:'бабочка бабочек',20:'шелковый путь',30:'тяготение притяжение почему падают предметы',31:'звуковые волны слышим звук',
 38:'ложка кажется сломанной воде',40:'вулканы извержение',46:'появляется радуга цвета радуги rainbows',47:'северное сияние',
 50:'фотоаппарат камера',52:'мультфильмы мультипликация',60:'пи число π',61:'последовательность фибоначчи',66:'производные',
 70:'запоминание воспоминания помним',72:'спим сны снятся спят спать люди сон',80:'растут цены дорожают',81:'спроса предложения'
}
const examples=[], frequency=new Map()
for (const topic of library){
  const docs=[...topic.names,aliases[topic.id], ...topic.brief,...Object.values(topic.articles).map(x=>x.body.slice(0,450))]
  topic.search=normalize(docs.filter(Boolean).join(' '))
  for(const [i,doc] of docs.entries()){
    if(!doc)continue
    const terms=features(tokenize(doc))
    for(const key of terms) frequency.set(key,(frequency.get(key)||0)+1)
    examples.push({topic,terms,boost:i<3?1.3:1})
  }
}
const weight=key=>Math.log((examples.length+1)/(1+(frequency.get(key)||0)))**2*(key.startsWith('~')?1:2)
const norm=terms=>Math.sqrt([...terms].reduce((sum,key)=>sum+weight(key),0))||1
for(const ex of examples)ex.norm=norm(ex.terms)
function nearest(question){
  const words=tokenize(question),input=features(words),length=norm(input)
  const scores=new Map()
  for(const ex of examples){
    let matched=0
    for(const term of input) if(ex.terms.has(term))matched+=weight(term)
    const cosine=matched/(length*ex.norm)
    const score=ex.boost*cosine
    scores.set(ex.topic,Math.max(scores.get(ex.topic)||0,score))
  }
  for(const item of library){
    const titles=item.names.map(normalize)
    if (words.length===1 && tokenize(aliases[item.id]||"").includes(words[0])) scores.set(item,1.15)
    if(titles.some(n=>n===normalize(question)))scores.set(item,2)
    else if(words.length&&words.every(w=>titles.some(n=>n.split(' ').includes(w))))scores.set(item,1.5)
  }
  return [...scores].sort((a,b)=>b[1]-a[1])
}

// Уточнения к теме. Ищем предложение, лучше всего покрывающее дополнительные
// слова вопроса. Заголовок исключаем, иначе он всегда выигрывает у деталей.
function evidence(topic,question,language) {
  const known=new Set(topic.names.flatMap(tokenize))
  const terms=tokenize(question).filter(w=>w.length>3&&!known.has(w))
  if(!terms.length)return ''
  const sentences=topic.articles[language].body.split(/(?<=[.!?])\s+/u)
  let best='',max=0
  for(const sentence of sentences) {
    if(sentence.length<42||sentence.length>350)continue
    const tokens=tokenize(sentence)
    const score=terms.filter(term=>tokens.some(w=>w===term||(term.length>5&&w.startsWith(term.slice(0,-2))))).length
    if(score>max){best=sentence;max=score}
  }
  return best
}
