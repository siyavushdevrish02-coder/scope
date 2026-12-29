// Синтетические оценки соответствия нужны для воспроизводимого эксперимента.
const defaults = {tech: 95, travel: 80, music: 65, design: 55, food: 45}
const colors = {tech:'#4966d7', travel:'#168470', music:'#a462bb', design:'#da5838', food:'#c58a15'}
const catalog = [
  ['algorithm',99,'Алгоритмы ленты','Feed algorithms','Лента алгоритмдері'],
  ['keys',94,'Звук клавиатуры','Keyboard sounds','Пернетақта дыбысы'],
  ['hike',97,'Съёмка в горах','Filming a solo hike','Тауда видео түсіру'],
  ['summit',92,'Путь к вершине','The summit trail','Шыңға барар жол'],
  ['vinyl',96,'Виниловые пластинки','Vinyl records','Күйтабақтар'],
  ['crash',90,'Звон тарелки','Ringing cymbals','Табақша сыңғыры'],
  ['bowl',99,'Гончарный круг','The pottery wheel','Қыш шарығы'],
  ['light',89,'Свет в интерьере','Interior lighting','Бөлме жарығы'],
  ['calzone',98,'Закрытая пицца','Folded pizza','Жабық пицца']
].map(([id,match,ru,en,kk])=>({id,match,ru,en,kk,topic:stories.find(s=>s.id===id).topic}))

const labels = {
 ru:{
  lab:'Эксперимент',method:'Как это работает',journal:'Журнал',title:'Кто управляет лентой?',
  intro:'Измени свои интересы и посмотри, как алгоритм переставит одни и те же статьи.',
  knobs:'Твои интересы',reset:'Сбросить',balance:'Разнообразие',familiar:'Больше похожего',explore:'Больше нового',
  hint:'Чем выше значение, тем ниже опускаются повторные статьи на одну тему.',
  before:'По интересам',after:'С разнообразием',source:'Демо · 9 статей',top:'Первые пять мест',all:'Все места',
  coverage:'Тем в первой пятёрке',concentration:'Доля ведущей темы',relevance:'Среднее совпадение',
  inspect:'Нажми на статью, чтобы узнать причину её позиции.',why:'Почему это место?',read:'Читать статью',score:'Итоговый балл',prior:'Похожих выше',base:'Совпадение',weight:'Интерес',topic:'Тема',download:'Скачать CSV',close:'Закрыть',none:'Включи хотя бы одну тему, чтобы собрать ленту.',position:'Место',custom:'Мой набор', upload:'Загрузить CSV',error:'Проверь CSV. Нужны колонки title,topic,match и от 5 до 50 строк.',sample:'Пример CSV',
  what:'Что меняется, если снизить приоритет повторов?',how:'Слева статьи отсортированы по совпадению. Это твой интерес к теме, умноженный на оценку статьи и делённый на 100. В демо оценки заданы вручную. Значение 0 у темы скрывает её.',
  rule:'Справа алгоритм выбирает по одной статье. После каждого выбора он пересчитывает баллы оставшихся. Чем чаще тема уже встречалась, тем больше штраф. При равенстве побеждает первая строка в наборе.',
  formula:'Балл = совпадение / (1 + повторы × разнообразие / 50)',
  limits:'Сравни число тем, долю самой частой темы и среднее совпадение в первых пяти строках. Если статей меньше пяти, учитываются все доступные. Это модель рекомендаций, она не измеряет реальную пользу для человека.',
  files:'Свой набор остаётся в браузере до перезагрузки. Используй CSV в UTF-8 со столбцами title, topic, match. Темы — tech, travel, music, design, food. Оценка от 0 до 100. От 5 до 50 статей.',
  preview:'Проверить на своих данных',try:'Пример с музыкой',fewer:'Сейчас в ленте меньше пяти статей',settings:'Параметры ленты',explain:'При таком интересе статья получает',points:'балла до поправки на повторы.'
 },
 en:{
  lab:'Experiment',method:'How it works',journal:'Journal',title:'Who controls your feed?',
  intro:'Adjust your interests and see how the algorithm rearranges the same stories.',
  knobs:'Your interests',reset:'Reset',balance:'Diversity',familiar:'More familiar',explore:'More discovery',
  hint:'Higher values push repeated topics further down the feed.',
  before:'By interest',after:'With diversity',source:'Demo · 9 stories',top:'First five places',all:'All places',
  coverage:'Topics in the top five',concentration:'Leading topic share',relevance:'Average match',
  inspect:'Select a story to see why it landed there.',why:'Why this position?',read:'Read story',score:'Final score',prior:'Similar stories above',base:'Match',weight:'Interest',topic:'Topic',download:'Export CSV',close:'Close',none:'Enable a topic to build a feed.',position:'Position',custom:'My dataset',upload:'Import CSV',error:'Check the CSV. Use title,topic,match and 5 to 50 rows.',sample:'Sample CSV',
  what:'What changes when we penalize repetition?',how:'On the left, stories are sorted by match. This is your interest in a topic times a story rating divided by 100. Demo ratings are hand-picked. An interest of 0 hides a topic.',
  rule:'On the right the algorithm selects one story at a time and scores the rest again. Every earlier story on the same topic increases the penalty. Ties follow input order.',
  formula:'Score = match / (1 + repeats × diversity / 50)',
  limits:'Compare topic count, the share of the most common topic and mean match in the first five positions, or all available stories if fewer. This simulation does not measure actual user benefit.',
  files:'Your data stays in this browser until reload. Use UTF-8 CSV with title, topic, match. Topics are tech, travel, music, design, food. Supply 5–50 stories with ratings from 0 to 100.',
  preview:'Test your own data',try:'Music example',fewer:'Fewer than five stories available',settings:'Feed settings',explain:'With this interest the story earns',points:'points before the repeat penalty.'
 },
 kk:{
  lab:'Тәжірибе',method:'Қалай жұмыс істейді?',journal:'Журнал',title:'Лентаңды кім басқарады?',
  intro:'Қызығушылығыңды өзгертіп, алгоритм мақалаларды қалай реттейтінін бақыла.',
  knobs:'Қызығушылықтарың',reset:'Қалпына келтіру',balance:'Әралуандық',familiar:'Ұқсас тақырыптар',explore:'Жаңа тақырыптар',
  hint:'Мән өскен сайын бір тақырыптағы келесі мақалалар төмен түседі.',
  before:'Қызығушылық бойынша',after:'Әралуандықпен',source:'Мысал · 9 мақала',top:'Алғашқы бес орын',all:'Барлық орын',
  coverage:'Бестіктегі тақырыптар',concentration:'Басты тақырыптың үлесі',relevance:'Орташа сәйкестік',
  inspect:'Мақаланың орнын түсіну үшін оны таңда.',why:'Неге осы орында?',read:'Мақаланы оқу',score:'Жалпы ұпай',prior:'Жоғарыдағы ұқсас мақалалар',base:'Сәйкестік',weight:'Қызығушылық',topic:'Тақырып',download:'CSV жүктеп алу',close:'Жабу',none:'Кемінде бір тақырыпты қос.',position:'Орын',custom:'Менің деректерім',upload:'CSV енгізу',error:'CSV файлын тексер. title,topic,match бағандары және 5–50 жол қажет.',sample:'CSV үлгісі',
  what:'Қайталауды азайтсақ не өзгереді?',how:'Сол жақтағы мақалалар сәйкестік бойынша сұрыпталған. Қызығушылық мәні мақала бағасына көбейтіліп, 100-ге бөлінеді. Мысалдағы бағалар қолмен қойылған. 0 тақырыпты жасырады.',
  rule:'Оң жақта алгоритм бір мақаланы таңдап, қалғандарының ұпайын қайта есептейді. Тақырып жиі қайталанса, ұпай азаяды. Тең болса, файлдағы рет сақталады.',
  formula:'Ұпай = сәйкестік / (1 + қайталау × әралуандық / 50)',
  limits:'Алғашқы бес мақаладағы тақырып санын, ең жиі тақырыптың үлесін және орташа сәйкестікті салыстыр. Бестен аз болса, барлығы есептеледі. Бұл үлгі адамның нақты пайдасын өлшемейді.',
  files:'Файл браузерде бет жаңарғанша сақталады. UTF-8 CSV бағандары — title, topic, match. Тақырыптар — tech, travel, music, design, food. Баға 0–100, мақала саны 5–50.',
  preview:'Өз деректеріңмен тексер',try:'Музыка мысалы',fewer:'Мақала саны бестен аз',settings:'Лента параметрлері',explain:'Бұл мақала қайталау есептелмей тұрып',points:'ұпай алады.'
 }
}
