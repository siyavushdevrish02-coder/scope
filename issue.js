// По одному короткому тексту и одному ролику Scope на каждую тему.
const newStories = [
  {
    id: 'hike', topic: 'travel',
    video: { seconds: 15 },
    ru: {
      title: 'Кто снимает туриста, если он идёт один?',
      intro: 'В кадре человек с рюкзаком уходит вдаль. Вокруг только горы. А кто остался за камерой?',
      paragraphs: [
        'Иногда за камерой никого нет. Турист ставит её на подставку с тремя ножками. Она называется штатив. Он включает запись, проходит мимо и скрывается за поворотом.',
        'Потом ему приходится вернуться за камерой. В готовом видео эту часть обычно вырезают. Так один человек может снять целый поход.'
      ],
      caption: "Видишь, турист идёт один. А кто тогда за камерой?|На самом деле, он сам поставил её на штатив.|А потом вернулся за камерой. Этот кусочек просто вырезали."
    },
    en: {
      title: 'Who films a solo hiker?',
      intro: 'A hiker walks away into the mountains. No one else is on the trail. Who’s behind the camera?',
      paragraphs: [
        'Sometimes the answer is no one. The hiker puts the camera on a stand with three legs. It’s called a tripod. He presses record and walks past the camera until the trail turns.',
        'Then he walks all the way back to pick it up. He usually cuts that part out of the video. That’s how one person can film a whole trip.'
      ],
      caption: "He's out here all alone. So who's filming him?|He set up the camera himself, on a tripod.|Then he walked back to get it. That part got cut."
    },
    kk: {
      title: 'Жалғыз жүрген саяхатшыны кім түсіреді?',
      intro: 'Арқасына сөмке асынған адам тауға қарай кетіп барады. Маңайда ешкім жоқ. Сонда камераның артында кім тұр?',
      paragraphs: [
        'Кейде камераның артында ешкім тұрмайды. Саяхатшы камераны үш аяқты тірекке қояды. Оны штатив деп атайды. Сосын камераны қосып, соқпақтың бұрылысына дейін жүріп өтеді.',
        'Камераны алып кету үшін оған кері қайту керек. Кейін ол осы тұсты видеодан қиып тастайды. Бір адам бүкіл сапарын осылай түсіре алады.'
      ],
      caption: "Бұл адам тауда жалғыз жүр. Сонда оны кім түсіріп жатыр?|Камераны жерге өзі қойды да, алға қарай жүріп кетті.|Сосын кері қайтып, камераны алды. Оны біз көрмейміз."
    }
  },
  {
    id: 'keys', topic: 'tech',
    video: { seconds: 15 },
    ru: {
      title: 'Почему клавиши звучат по-разному?',
      intro: 'Нажми на любую букву, а потом на пробел. Даже на одной клавиатуре звук разный.',
      paragraphs: [
        'Под каждой клавишей механической клавиатуры есть маленький переключатель. Когда ты нажимаешь на клавишу, детали внутри двигаются. Некоторые переключатели при этом щёлкают.',
        'Пробел длиннее обычной клавиши. Под ним есть детали, которые помогают ему опускаться ровно, даже если нажать с краю. Они тоже могут издавать звук.'
      ],
      caption: "Нажми на букву. Под ней всего один переключатель.|А теперь на пробел. Слышишь, звук другой?|У длинной клавиши по бокам есть опоры. Они тоже звучат."
    },
    en: {
      title: 'Why do keys sound different?',
      intro: 'Press a letter, then the space bar. Even on the same keyboard, they can sound different.',
      paragraphs: [
        'Under each key on a mechanical keyboard is a small switch. Press the key and parts inside the switch move. Some switches make a click as they move.',
        'The space bar is wider than a letter key. It has extra parts to keep it level when you press one end. Those parts can make a sound too.'
      ],
      caption: "Press a letter. There's just one switch underneath it.|Now try the space bar. Hear the difference?|Those little supports at either end make a sound, too."
    },
    kk: {
      title: 'Пернелер неге әртүрлі дыбыс шығарады?',
      intro: 'Бір әріпті, сосын бос орын пернесін басып көр. Екеуінің дыбысы екі түрлі.',
      paragraphs: [
        'Механикалық пернетақтада әр перненің астында кішкентай тетік бар. Пернені басқанда тетіктің ішіндегі бөлшектер қозғалады. Кейбір тетіктер сол кезде сырт етеді.',
        'Бос орын пернесі әріп пернесінен ұзын. Шетінен бассаң да, екі жағы бірдей төмен түсуі үшін астына қосымша бөлшектер қойылады. Олар да дыбыс шығаруы мүмкін.'
      ],
      caption: "Алдымен бір әріпті басып көр. Астында бір тетік бар.|Енді мына ұзын пернені бас. Дыбысын байқадың ба?|Оның екі жағында қосымша тіректер бар. Олар да үн шығарады."
    }
  },
  {
    id: 'bowl', topic: 'design',
    video: { seconds: 15 },
    ru: {
      title: 'Как из комка глины получается пиала?',
      intro: 'Попробуй нарисовать ровный круг от руки. Теперь представь, что под карандашом вращается сама бумага.',
      paragraphs: [
        'Похожим способом работает гончар. Он кладёт мягкую глину в центр крутящегося диска и делает пальцами ямку посередине.',
        'Одна рука поддерживает стенку изнутри, вторая — снаружи. Глина проходит между пальцами. Мастер медленно ведёт руки вверх, и стенка становится выше и тоньше.'
      ],
      caption: "Как из комка глины получается такая ровная пиала?|Круг вращается, а мастер пальцами вдавливает глину в центре.|Теперь он плавно расширяет края. И вот пиала готова."
    },
    en: {
      title: 'How does a ball of clay become a bowl?',
      intro: 'Try drawing a perfect circle by hand. Now imagine the paper spinning under your pencil.',
      paragraphs: [
        'A potter works in a similar way. He puts soft clay in the centre of a spinning wheel and makes a dip in the middle with his fingers.',
        'One hand supports the clay from inside, the other from outside. The clay turns between his fingers. As he moves his hands up, the walls grow taller and thinner.'
      ],
      caption: "How do you get a perfectly round bowl from a lump of clay?|As the wheel spins, the potter opens up the center.|Now watch the rim spread out. There's our bowl."
    },
    kk: {
      title: 'Бір уыс саздан кесе қалай жасалады?',
      intro: 'Қолмен дөңгелек сызып көр. Ал енді қарындашыңның астындағы қағаз өзі айналып тұр деп елестет.',
      paragraphs: [
        'Қыш шебері де осыған ұқсас әдісті қолданады. Ол жұмсақ сазды айналып тұрған дөңгелектің дәл ортасына қояды. Сосын саусағымен саздың ортасын шұңқырлайды.',
        'Бір қолымен кесенің қабырғасын ішінен, екінші қолымен сыртынан ұстайды. Саз саусақтарының арасынан айналып өтеді. Шебер қолын баяу көтерген сайын кесенің қабырғасы биіктеп, жұқарады.'
      ],
      caption: "Бір уыс саздан әдемі кесе қалай жасалады?|Саз айналып тұр. Шебер оның ортасын саусақпен басады.|Содан соң екі жағын кеңейтеді. Міне, кесе дайын."
    }
  },
  {
    id: 'crash', topic: 'music',
    video: { seconds: 15 },
    ru: {
      title: 'Почему тарелка звенит после удара?',
      intro: 'Барабанщик уже поднял палочку, а звук всё ещё слышен.',
      paragraphs: [
        'После удара тонкая металлическая тарелка дрожит. Вместе с ней двигается воздух рядом. По воздуху звук доходит до наших ушей.',
        'Постепенно тарелка дрожит всё слабее. Звон затихает. Если барабанщик придержит край рукой, звук оборвётся почти сразу.'
      ],
      caption: "Палочка уже отскочила. А почему тарелка всё ещё звенит?|Присмотрись. Металл дрожит. От него дрожит и воздух.|Постепенно колебания становятся слабее, и звон затихает."
    },
    en: {
      title: 'Why does a cymbal keep ringing?',
      intro: 'The drummer lifts the stick, but you can still hear the sound.',
      paragraphs: [
        'A cymbal is a thin metal disc. When a stick hits it, the disc shakes. It moves the air around it, and the sound travels through the air to your ears.',
        'The metal moves less and less as the sound fades. If the drummer holds the edge, the ringing stops almost at once.'
      ],
      caption: "The stick's already bounced off. Why's the cymbal still ringing?|Look closely. The metal's vibrating, moving the air around it.|As those vibrations get smaller, the sound fades away."
    },
    kk: {
      title: 'Соққыдан кейін дыбыс неге созылады?',
      intro: 'Барабаншы таяқшасын көтеріп үлгерді. Ал темір табақшаның сыңғыры әлі естіліп тұр.',
      paragraphs: [
        'Таяқша тигенде жұқа металл табақша дірілдей бастайды. Айналасындағы ауа да қозғалады. Дыбыс ауа арқылы құлағымызға жетеді.',
        'Табақшаның дірілі бірте-бірте бәсеңдеп, дыбыс та басылады. Барабаншы табақшаның жиегін қолымен ұстаса, дыбыс бірден дерлік тоқтайды.'
      ],
      caption: "Таяқша тиіп кетті. Ал табақша неге әлі сыңғырлап тұр?|Жақсылап қарашы. Металл дірілдеп, ауаны тербетеді.|Тербеліс бірте-бірте әлсіреп, дыбыс басылады."
    }
  },
  {
    id: 'calzone', topic: 'food',
    video: { seconds: 15 },
    ru: {
      title: 'Зачем складывать пиццу пополам?',
      intro: 'Представь пиццу, у которой вся начинка спрятана внутри. В Италии её называют кальцоне.',
      paragraphs: [
        'Тесто раскатывают в круг. Сыр, помидоры и другие продукты кладут только на одну половину. Второй половиной накрывают начинку, а края плотно соединяют.',
        'Тесто снаружи подрумянивается. Внутри плавится сыр, а часть влаги превращается в пар. Поэтому, когда разрежешь кальцоне, начинка может оказаться гораздо горячее корочки.'
      ],
      caption: "Заметил, что начинка лежит только с одной стороны?|А теперь сложим тесто пополам. Вся начинка внутри!|Осталось плотно прижать края, чтобы сыр не вытек."
    },
    en: {
      title: 'Why fold a pizza in half?',
      intro: 'Imagine a pizza with all the toppings tucked inside. In Italy it’s called a calzone.',
      paragraphs: [
        'Roll the dough into a circle. Put cheese, tomatoes and other fillings on just one half. Fold the empty side over the filling and press the edges together.',
        'The outside turns golden. Inside, the cheese melts and some of the water turns to steam. When you cut a calzone open, the filling can be much hotter than the crust.'
      ],
      caption: "Notice how all the filling sits on one half of the dough?|Fold the other half over it, and you've got a calzone.|Pinch the edges shut so the cheese stays inside as it melts."
    },
    kk: {
      title: 'Пиццаны неге екіге бүктейді?',
      intro: 'Барлық салмасы ішінде тұрған пиццаны елестет. Италияда оны кальцоне деп атайды.',
      paragraphs: [
        'Қамырды дөңгелетіп жаяды. Ірімшік, қызанақ пен басқа да өнімдерді қамырдың бір жартысына ғана салады. Бос жартысымен бетін жауып, шеттерін жабыстырады.',
        'Сырты қызарып піседі. Ішінде ірімшік еріп, судың бір бөлігі буға айналады. Сондықтан кальцонені кескенде ішіндегі салмасы сыртқы қабатынан әлдеқайда ыстық болуы мүмкін.'
      ],
      caption: "Қарашы, ірімшікті қамырдың бір жағына ғана салдық.|Енді қамырды екіге бүктейміз. Ірімшік ішінде қалды.|Еріген ірімшік ағып кетпесін деп, шетін мықтап жабамыз."
    }
  }
]
