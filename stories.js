// Один ID связывает переводы. Старые закладки остаются у прежних заметок.
const locales = { ru: 'ru-RU', kk: 'kk-KZ', en: 'en-GB' }
const topics = {
  all:    { ru: 'Все',          kk: 'Бәрі',       en: 'All' },
  travel: { ru: 'Путешествия',  kk: 'Саяхат',     en: 'Travel' },
  tech:   { ru: 'Технологии',   kk: 'Технология', en: 'Technology' },
  design: { ru: 'Дизайн',       kk: 'Дизайн',     en: 'Design' },
  music:  { ru: 'Музыка',       kk: 'Музыка',     en: 'Music' },
  food:   { ru: 'Еда',          kk: 'Тағам',      en: 'Food' }
}

const archive = [
  {
    id: 'summit', topic: 'travel',
    ru: {
      title: 'Зачем мы идём в горы?',
      intro: 'В начале пути все говорят о вершине. Через час обсуждают, кто взял яблоки и почему в соседней долине ещё лежит снег.',
      paragraphs: [
        'На горном гребне все достают телефоны. На снимке видна вся долина. А на что ещё стоило бы обратить внимание?',
        'Ветер свистит в лямке рюкзака. В термосе стучит льдинка. Старый друг рассказывает историю, которую ты слышишь впервые. Что из этого ты вспомнишь через год?'
      ]
    },
    en: {
      title: 'Why do we climb mountains?',
      intro: 'At first, everyone talks about the top. An hour later they’re asking who brought apples and why there’s still snow in the next valley.',
      paragraphs: [
        'On the ridge, everyone takes a photo. The whole valley fits on the screen. What else is worth noticing?',
        'Wind whistles through a backpack strap. Ice rattles in a bottle. An old friend tells you a story you’ve never heard. Which part will you remember a year from now?'
      ]
    },
    kk: {
      title: 'Біз тауға неге шығамыз?',
      intro: 'Жол басында бәрі шың туралы айтады. Бір сағаттан соң кім алма әкелгенін, көрші аңғарда неге әлі қар жатқанын сұрай бастайды.',
      paragraphs: [
        'Жотаға шыққанда бәрі суретке түсіреді. Бүкіл аңғар экранға сыйып кетеді. Айналаңнан тағы не байқауға болады?',
        'Жел сөмкенің бауынан ысқырып өтеді. Термоста мұз сыңғырлайды. Ескі досың бұрын естімеген бір әңгіме айтады. Бір жылдан кейін осының қайсысы есіңде қалады?'
      ]
    }
  },
  {
    id: 'algorithm', topic: 'tech',
    ru: {
      title: 'Откуда лента знает, что тебе нравится?',
      intro: 'Ты один раз посмотрел, как починить кофемолку. А теперь в ленте одни кофемолки.',
      paragraphs: [
        'Представь простое правило. Досмотрел видео — тема получает балл. Пропустил — теряет балл. Сначала лента показывает темы, у которых больше баллов.',
        'Есть одна загвоздка. Ты уже починил кофемолку, а лента об этом не знает. Поэтому иногда проще нажать «Не интересно», чем снова и снова листать дальше.'
      ]
    },
    en: {
      title: 'How does your feed know what you like?',
      intro: 'You watched one video on fixing a coffee grinder. Now your feed is full of them.',
      paragraphs: [
        'Imagine a simple rule. A topic gets a point when you finish a video and loses one when you skip. The topics with the most points come first.',
        'There’s a catch. The grinder works now. Your feed doesn’t know that. Sometimes one tap on “Not interested” says more than a week of scrolling.'
      ]
    },
    kk: {
      title: 'Лента саған не ұнайтынын қайдан біледі?',
      intro: 'Кофе тартқышты жөндеу туралы бір видео көрдің. Енді лентаң толған кофе тартқыш.',
      paragraphs: [
        'Мынадай ережені елестет. Видеоны соңына дейін көрсең, сол тақырыпқа бір ұпай қосылады. Өткізіп жіберсең, бір ұпай шегеріледі. Ұпайы көп тақырыптар бірінші көрсетіледі.',
        'Бірақ кофе тартқышты жөндеп қойғаныңды лента білмейді. Кейде келесі видеоларды өткізе бергенше «Қызық емес» дегенді бір рет басқан оңай.'
      ]
    }
  },
  {
    id: 'light', topic: 'design',
    ru: {
      title: 'Как свет меняет комнату?',
      intro: 'Сними одну и ту же комнату утром, днём и вечером. Каждый раз вставай на одно и то же место.',
      paragraphs: [
        'Утром посмотри, чья тень на полу. Это рама окна или листья на подоконнике? Днём найди белую стену. На ней может быть виден зелёный свет от дерева за окном.',
        'Вечером сравни три фото. Где тебе хотелось бы поставить кресло для чтения?'
      ]
    },
    en: {
      title: 'How does light change a room?',
      intro: 'Take a photo of the same room in the morning, at noon and in the evening. Stand in the same spot each time.',
      paragraphs: [
        'In the morning, look at a shadow on the floor. Did the window frame make it, or a leaf on the sill? At noon, look for a white wall. A tree outside might give it a green glow.',
        'Compare all three photos in the evening. Where would you put a reading chair?'
      ]
    },
    kk: {
      title: 'Жарық бөлмені қалай өзгертеді?',
      intro: 'Бір бөлмені таңертең, түсте және кешке суретке түсір. Әр жолы бір орында тұр.',
      paragraphs: [
        'Таңертең едендегі көлеңкеге қара. Ол терезе жақтауының көлеңкесі ме, әлде жапырақтікі ме? Түсте ақ қабырғаға қара. Терезенің сыртындағы ағаштан оған жасыл реңк түсуі мүмкін.',
        'Кешке үш суретті салыстыр. Кітап оқитын креслоны қай жерге қояр едің?'
      ]
    }
  },
  {
    id: 'vinyl', topic: 'music',
    ru: {
      title: 'Зачем переворачивать пластинку?',
      intro: 'Когда первая сторона заканчивается, кому-то приходится встать с дивана и перевернуть пластинку.',
      paragraphs: [
        'В тишине вдруг слышно, как гудит холодильник. Кто-то спрашивает, что сейчас играло. Другой ищет на обложке имя барабанщика.',
        'Попробуй устроить такую паузу сам. Выбери три трека и отключи автовоспроизведение. Когда музыка закончится, подожди минуту. Что ты хочешь услышать дальше?'
      ]
    },
    en: {
      title: 'Why flip a record over?',
      intro: 'When the first side ends, someone has to get off the sofa and flip the record.',
      paragraphs: [
        'For a moment you can hear the fridge. Someone asks what was playing. A friend checks the cover for the drummer’s name.',
        'Try giving a playlist the same pause. Pick three tracks and turn off autoplay. When the last one ends, wait a minute. What do you want to hear next?'
      ]
    },
    kk: {
      title: 'Күйтабақты неге аударамыз?',
      intro: 'Күйтабақтың бір беті аяқталғанда біреу орнынан тұрып, оны аударуы керек.',
      paragraphs: [
        'Бөлме тынышталып, тоңазытқыштың гуілі естіледі. Біреу жаңа ғана қандай ән ойнағанын сұрайды. Досың барабаншының атын мұқабадан іздейді.',
        'Осындай үзілісті өзің де жасап көр. Үш ән таңдап, автоматты ойнатуды өшір. Соңғы ән біткенде бір минут күте тұр. Енді не тыңдағың келеді?'
      ]
    }
  }
]

const stories = [...newStories, ...archive]
