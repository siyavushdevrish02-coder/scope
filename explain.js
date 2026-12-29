// Короткие ответы написаны заранее. Модель ищет ближайший пример вопроса.
const explanations = {
  algorithm: [
    'Лента замечает, какие ролики ты досматриваешь, и предлагает похожие. Даже случайный просмотр она может принять за интерес.',
    'A feed can use the videos you finish as clues and show you similar ones. Even a one-off view can look like an interest.',
    'Лента қай видеоны соңына дейін көргеніңді ескеріп, ұқсас видеолар ұсынады. Бір рет көрген нәрсеңді де қызығушылық деп қабылдауы мүмкін.',
    'алгоритм рекомендаций|как работают рекомендации в тиктоке|почему тик ток показывает одно и то же|почему мне рекомендуют видео|как работает лента|recommendation algorithm|why does tiktok keep showing similar videos|ұсыныстар қалай жұмыс істейді|алгоритм қалай жұмыс істейді'
  ],
  hike: [
    'Турист ставит камеру на штатив, проходит перед ней и возвращается за камерой. Обратный путь вырезает при монтаже.',
    'The hiker sets up a tripod, walks past it, then doubles back for the camera. The return trip gets cut out.',
    'Саяхатшы камераны штативке қойып, алдынан өтіп кетеді. Кейін камераны алып кетуге оралады да, сол тұсты видеодан қиып тастайды.',
    'как снимать себя в походе|кто снимает путешественника|камера штатив|filming yourself hiking|solo camera tripod|камерамен өзін түсіру'
  ],
  keys: [
    'Под каждой клавишей есть механизм. При нажатии он двигается, а корпус усиливает звук. У длинного пробела есть ещё и опоры, поэтому он звучит иначе.',
    'Each key has a moving switch. The case carries its sound. The long space bar also has supports that change the sound.',
    'Әр перненің астында қозғалатын тетік бар. Пернетақта қорабы дыбысты күшейтеді. Ұзын бос орын пернесінің қосымша тіректері де дыбысқа әсер етеді.',
    'почему клавиатура шумит|звук клавиатуры|механическая клавиатура|кнопки щелкают|keyboard noise|mechanical keyboard sound|пернетақта дыбысы'
  ],
  calzone: [
    'Кальцоне — закрытая пицца. Тесто складывают и защипывают края, чтобы сыр и соус остались внутри.',
    'A calzone is a folded pizza. Pinching the edges together keeps the sauce and melted cheese inside.',
    'Кальцоне — жабық пицца. Ірімшік пен тұздық ағып кетпес үшін қамырды бүктеп, шетін жабыстырады.',
    'что такое кальцоне|закрытая пицца|почему пиццу складывают|what is calzone|folded pizza|кальцоне деген не|жабық пицца'
  ],
  bowl: [
    'Гончарный круг вращает глину. Мастер нажимает пальцами в одном месте, и за один оборот так меняется вся стенка пиалы.',
    'A wheel spins the clay. The potter holds a finger in one spot and shapes the whole wall in a single turn.',
    'Шарық сазды айналдырады. Шебер саусағын бір жерде ұстаса, бір айналымда кесенің бүкіл қабырғасы пішінделеді.',
    'гончарный круг|как делают посуду из глины|лепка пиалы|pottery wheel|making a clay bowl|саздан кесе жасау'
  ],
  crash: [
    'После удара металл ещё немного дрожит. Он заставляет дрожать воздух, и мы слышим звон. Коснись края тарелки рукой, и звук быстро затихнет.',
    'The metal keeps vibrating after the hit. It moves the air and you hear a ring. Touch the edge and the ringing quickly fades.',
    'Соққыдан кейін металл біраз уақыт дірілдейді. Ауа да тербеліп, біз сыңғыр естиміз. Шетін ұстасаң, дыбыс тез басылады.',
    'почему звенит тарелка|звук барабанных тарелок|вибрация металла|cymbal vibration|cymbals ringing|тарелка сыңғыры'
  ],
  light: [
    'Лампа у стены подчёркивает неровности длинными тенями. Если направить её в светлый потолок, свет рассеется, а тени станут мягче.',
    'A lamp close to a wall casts long shadows across bumps. Bounce the light off a pale ceiling and the shadows soften.',
    'Қабырғаға жақын шам ұзын көлеңке түсіреді. Шамды ашық түсті төбеге бағыттасаң, жарық шашырап, көлеңке жұмсарады.',
    'освещение комнаты|свет лампы тени|room lighting|lamp shadows|бөлме жарығы'
  ],
  vinyl: [
    'На каждой стороне пластинки своя дорожка. Когда игла доходит до конца первой, пластинку переворачивают, чтобы услышать продолжение.',
    'Each side of a record has its own groove. When the needle reaches the end, you turn the record over to hear the rest.',
    'Күйтабақтың екі бетінде бөлек дыбыс жолы бар. Бір жағы аяқталғанда, жалғасын тыңдау үшін оны аударады.',
    'винил|виниловые пластинки|vinyl record|күйтабақ'
  ],
  summit: [
    'Одним нравится вид с вершины. Другим запоминается сама дорога — например, разговор с другом на привале.',
    'Some go for the view. Others remember the walk itself, like a conversation with a friend during a break.',
    'Біреулер шыңнан көрінетін көрініс үшін барады. Енді бірінің есінде жолда досымен әңгімелескен сәт қалады.',
    'почему люди ходят в горы|смысл походов|why go hiking|тауға шығу'
  ]
}

// Символьные тройки позволяют сопоставить разные окончания и небольшие опечатки.
function features(value) {
  const tokens = value.toLowerCase().replaceAll('ё','е').match(/\p{L}+/gu) || []
  const vector = new Set()
  for (const token of tokens) {
    if (token.length < 3 || /^(как|почему|зачем|что|такое|это|мне|объясни|работает|what|why|does|how|the|қалай|неге|деген)$/.test(token)) continue
    const word = '^' + token
    for (let i = 0; i <= word.length - 3; i++) vector.add(word.slice(i, i + 3))
  }
  return vector
}

const examples = stories.flatMap(story => {
  const titles = Object.keys(locales).map(lang => story[lang].title)
  return [...titles, ...explanations[story.id][3].split('|')].map(q => ({story, vector: features(q)}))
})

function classify(question) {
  const input = features(question)
  let best = null
  let score = 0.39
  for (const {story, vector} of examples) {
    let same = 0
    for (const part of vector) if (input.has(part)) same++
    const similarity = 2 * same / (input.size + vector.size)
    if (same >= 3 && similarity > score) {
      best = story
      score = similarity
    }
  }
  return best
}
