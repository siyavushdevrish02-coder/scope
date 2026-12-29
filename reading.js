// Время чтения приблизительное. Округляем до минуты на каждую заметку.
// Берём более длинный перевод, чтобы выбор языка не менял готовый план.
function minutesFor(story) {
  const lengths = Object.keys(locales).map(lang => {
    const { title, intro, paragraphs } = story[lang]
    return [title, intro, ...paragraphs].join(' ').trim().split(/\s+/).length
  })
  return Math.max(1, Math.ceil(Math.max(...lengths) / 180))
}

const readingKey = 'scope.reading.v1'
const budgets = [1, 3, 5]
const storyById = new Map(stories.map(story => [story.id, story]))
const finished = new Set()
let session = null
let selection = []
let budget = 3
let fontSize = 18

// Храним только идентификаторы заметок, чтобы прогресс работал на двух языках.
function restoreReading() {
  try {
    const data = JSON.parse(localStorage.getItem(readingKey))
    if (!data) return
    if (budgets.includes(data.budget)) budget = data.budget
    if ([16, 18, 20, 22, 24].includes(data.fontSize)) fontSize = data.fontSize
    if (Array.isArray(data.finished)) {
      for (const id of data.finished) if (storyById.has(id)) finished.add(id)
    }
    const plan = data.session
    if (Array.isArray(plan?.ids) &&
        Number.isInteger(plan.index) && plan.index >= 0 && plan.index < plan.ids.length) {
      const ids = plan.ids.filter(id => storyById.has(id))
      const index = plan.ids.slice(0, plan.index).filter(id => storyById.has(id)).length
      if (index < ids.length) session = { ids, index }
    }
  } catch {
    // Если браузер запретил хранение данных, читаем без сохранения между запусками.
  }
}

function saveReading() {
  try {
    localStorage.setItem(readingKey, JSON.stringify({budget, session, fontSize, finished: [...finished]}))
  } catch {
    // Локальное состояние всё равно доступно, пока вкладка открыта.
  }
}

// Сначала предлагаем новое. Когда всё прочитано, разрешаем повторить подборку.
function chooseStories(list, limit) {
  const unread = list.filter(story => !finished.has(story.id))
  const chosen = []
  let remaining = limit
  for (const story of unread.length ? unread : list) {
    const minutes = minutesFor(story)
    if (minutes <= remaining) {
      chosen.push(story)
      remaining -= minutes
    }
  }
  return chosen
}

restoreReading()

const readingLabels = {
  ru: {
    build: 'Подобрать чтение', resume: 'Продолжить', start: 'Начать чтение',
    title: 'Сколько есть времени?', unit: 'мин', again: 'Перечитать', estimate: 'без видео',
    paused: 'Ваша подборка', change: 'Собрать другую', review: 'Всё прочитано. Можно перечитать.',
    shorter: 'Всё новое из этой ленты поместилось в подборку.',
    tooLong: 'Для этих заметок нужно больше времени.',
    read: 'Прочитано', mark: 'Отметить прочитанным', undo: 'Отменить отметку',
    next: 'Прочитано, дальше', end: 'Завершить', done: 'На этом всё!',
    pause: 'Пауза', back: 'Вернуться', summary: 'Вы прочитали',
    smaller: 'Уменьшить текст', larger: 'Увеличить текст',
    step: (i, n) => 'Заметка ' + i + ' из ' + n
  },
  kk: {
    build: 'Оқуға таңдау', resume: 'Жалғастыру', start: 'Оқуды бастау',
    title: 'Қанша уақытың бар?', unit: 'мин', again: 'Қайта оқу', estimate: 'видеосыз',
    paused: 'Сенің топтамаң', change: 'Басқа топтама құру', review: 'Бәрін оқып шықтың. Қайта оқуға болады.',
    shorter: 'Лентадағы барлық жаңа мақала топтамаға кірді.',
    tooLong: 'Бұл мақалаларға көбірек уақыт қажет.',
    read: 'Оқылды', mark: 'Оқылды деп белгілеу', undo: 'Белгіні алып тастау',
    next: 'Оқыдым, әрі қарай', end: 'Аяқтау', done: 'Бүгінге осы!',
    pause: 'Үзіліс', back: 'Оралу', summary: 'Оқылғаны',
    smaller: 'Мәтінді кішірейту', larger: 'Мәтінді үлкейту',
    step: (i, n) => 'Мақала ' + i + ' / ' + n
  },
  en: {
    build: 'Plan a read', resume: 'Continue', start: 'Start reading',
    title: 'How much time do you have?', unit: 'min', again: 'Read again', estimate: 'excluding videos',
    paused: 'Your reading list', change: 'Make a new list', review: 'All caught up. You can read these again.',
    shorter: 'All new stories in this feed fit in your list.',
    tooLong: 'These stories need more time.',
    read: 'Read', mark: 'Mark as read', undo: 'Mark as unread',
    next: 'Mark read and continue', end: 'Finish', done: 'That’s a wrap!',
    pause: 'Pause', back: 'Go back', summary: 'You read',
    smaller: 'Decrease text size', larger: 'Increase text size',
    step: (i, n) => 'Story ' + i + ' of ' + n
  }
}

function duration(minutes) {
  return minutes + ' ' + readingLabels[language].unit
}

function updateReadingButton(list) {
  selection = list
  const button = $('#reading-plan')
  const text = readingLabels[language]
  button.hidden = !session && list.length === 0
  button.querySelector('span').textContent = session
    ? text.resume + ' · ' + session.index + '/' + session.ids.length
    : text.build
}

function planRows(list, position = 0) {
  return '<ol class="queue">' + list.map((story, index) => `
    <li>
      ${cover(story)}
      <span>${story[language].title}</span>
      ${index < position ? icon('check') : '<small>' + duration(minutesFor(story)) + '</small>'}
    </li>`).join('') + '</ol>'
}

function totalMinutes(list) {
  return list.reduce((sum, story) => sum + minutesFor(story), 0)
}

function planSummary(list) {
  const estimate = list.some(story => story.video) ? ' · ' + readingLabels[language].estimate : ''
  return words[language].count(list.length) + ' · ≈ ' + duration(totalMinutes(list)) + estimate
}

// До старта показываем состав подборки. Уже начатая подборка не меняется при поиске.
function displayPlan(resume = Boolean(session), minutes = budget) {
  const text = readingLabels[language]
  const panel = $('#plan')
  const list = resume ? session.ids.map(id => storyById.get(id)) : chooseStories(selection, minutes)
  const position = resume ? session.index : 0
  const review = list.length > 0 && list.every(story => finished.has(story.id))
  const options = budgets.map(n => `
    <button data-budget="${n}" aria-pressed="${n === minutes}">${duration(n)}</button>
  `).join('')
  let note = ''
  if (!list.length) note = text.tooLong
  else if (review) note = text.review
  else if (totalMinutes(list) < minutes) note = text.shorter

  panel.innerHTML = `${closeButton()}
    <h2 id="plan-title">${resume ? text.paused : text.title}</h2>
    ${resume ? '' : '<div class="durations">' + options + '</div>'}
    <p role="status">${resume ? text.step(position + 1, list.length) : planSummary(list)}</p>
    ${planRows(list, position)}
    ${!resume && note ? '<p class="note">' + note + '</p>' : ''}
    <div class="plan-actions">
      <button class="primary" id="start-reading" ${list.length ? '' : 'disabled'}>
        ${resume ? text.resume : review ? text.again : text.start} ${icon('arrow')}
      </button>
      ${resume && selection.length ? '<button id="replan">' + text.change + '</button>' : ''}
    </div>`
  if (!panel.open) panel.showModal()
  panel.querySelectorAll('[data-budget]').forEach(button => {
    button.onclick = () => {
      displayPlan(false, Number(button.dataset.budget))
      panel.querySelector('[aria-pressed=true]').focus({preventScroll: true})
    }
  })
  if ($('#replan')) $('#replan').onclick = () => displayPlan(false)
  $('#start-reading').onclick = () => {
    if (!resume) {
      session = {ids: list.map(story => story.id), index: 0}
      budget = minutes
      saveReading()
    }
    panel.close()
    updateReadingButton(selection)
    readStory(list[position], true)
  }
}

// Открытие статьи само по себе не означает, что человек её прочитал.
function readingControls(story, inSession) {
  const text = readingLabels[language]
  const mark = finished.has(story.id) ? text.undo : text.mark
  const advance = inSession && session.index + 1 < session.ids.length ? text.next : text.end
  return `<div class="reader-actions">
    ${inSession ? '<button class="pause">' + text.pause + '</button>' : ''}
    <button id="complete" class="primary">${icon('check')}${inSession ? advance : mark}</button>
  </div>`
}

function bindReader(story, inSession) {
  const text = readingLabels[language]
  const adjust = delta => {
    fontSize = Math.max(16, Math.min(24, fontSize + delta))
    reader.style.setProperty('--reading-size', fontSize + 'px')
    $('#smaller').disabled = fontSize === 16
    $('#larger').disabled = fontSize === 24
    if (delta) saveReading()
  }
  $('#smaller').onclick = () => adjust(-2)
  $('#larger').onclick = () => adjust(2)
  adjust(0)

  if (inSession) {
    $('#reader .pause').onclick = () => reader.close()
    $('#reader .close').setAttribute('aria-label', text.pause)
  }

  $('#complete').onclick = () => {
    if (!inSession) {
      if (finished.has(story.id)) finished.delete(story.id)
      else finished.add(story.id)
      saveReading()
      render()
      reader.close()
      return
    }
    finished.add(story.id)
    session.index++
    const ended = session.index === session.ids.length
    const list = session.ids.map(id => storyById.get(id))
    if (ended) session = null
    saveReading()
    render()
    if (ended) showRecap(list)
    else readStory(list[session.index], true)
  }
}

function showRecap(list) {
  const text = readingLabels[language]
  reader.innerHTML = `<div class="recap">
    ${closeButton()}
    <div class="seal">${icon('check')}</div>
    <h2 id="story-title" tabindex="-1">${text.done}</h2>
    <p>${text.summary} · ${words[language].count(list.length)}</p>
    ${planRows(list, list.length)}
    <button class="primary" id="back-to-feed">${text.back}</button>
  </div>`
  $('#back-to-feed').onclick = () => reader.close()
  reader.scrollTop = 0
  $('#story-title').focus({preventScroll: true})
}
