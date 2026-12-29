// Верхний переключатель меняет язык всего журнала.
const words = {
  ru: {
    home: 'Лента', title: 'Что тебе объяснить?',
    explain: 'Объяснить', sample: 'Что такое кальцоне?', try: 'Например',
    unknown: 'В Scope пока нет подходящего ответа. Попробуй один из вопросов выше.',
    priority: 'Показывать первой', neutral: 'Без приоритета', detail: 'Читать подробнее',
    reason: 'Почему в ленте?', chosen: 'Тема включена в «Моих интересах».', pinned: 'Ты выбрал эту тему первой.', filtered: 'Ты выбрал эту тему в фильтре.',
    purpose: 'Задай вопрос по материалам Scope или выбери тему для своей ленты.',
    answer: 'Читать ответ', next: 'Другой вопрос', results: 'Результаты поиска', others: 'Ещё вопросы', saved: 'Сохранённое', search: 'Поиск по журналу',
    interests: 'Мои интересы', apply: 'Применить', all: 'Выбрать все',
    preferences: 'Отметьте темы для своей ленты. Сохранённые заметки останутся в закладках.',
    required: 'Выберите хотя бы одну тему.', read: 'Читать', close: 'Закрыть',
    save: 'Сохранить', remove: 'Убрать из закладок', reset: 'Сбросить фильтры',
    empty: 'Здесь появятся заметки, которые вы сохраните.', back: 'Вернуться в ленту',
    missing: 'По вашему запросу ничего не нашлось.',
    demo: 'Выпуск 02', topics: 'Темы', language: 'Язык', sections: 'Разделы',
    more: 'Ещё почитать', watch: 'Смотреть', article: 'К статье',
    articleLanguage: 'Язык статьи', 
    
    count: n => n + (n === 1 ? ' заметка' : n >= 2 && n <= 4 ? ' заметки' : ' заметок')
  },
  kk: {
    home: 'Лента', title: 'Нені түсіндірейін?',
    explain: 'Түсіндір', sample: 'Кальцоне деген не?', try: 'Мысалы',
    unknown: 'Scope-та әзірге жауап жоқ. Жоғарыдағы сұрақтың бірін таңда.',
    priority: 'Алдымен көрсету', neutral: 'Басымдық жоқ', detail: 'Толығырақ оқу',
    reason: 'Неге лентада?', chosen: 'Бұл тақырып қызығушылықтарыңа кіреді.', pinned: 'Сен бұл тақырыпты бірінші таңдадың.', filtered: 'Сен осы тақырыпты таңдадың.',
    purpose: 'Scope мақалалары бойынша сұрақ қой немесе лентаңа тақырып таңда.',
    answer: 'Жауапты оқу', next: 'Келесі сұрақ', results: 'Іздеу нәтижелері', others: 'Басқа сұрақтар', saved: 'Сақталғандар', search: 'Журналдан іздеу',
    interests: 'Қызығушылықтарым', apply: 'Қолдану', all: 'Бәрін таңдау',
    preferences: 'Лентада көргің келетін тақырыптарды таңда. Сақтаған мақалаларың орнында қалады.',
    required: 'Кемінде бір тақырып таңда.', read: 'Оқу', close: 'Жабу',
    save: 'Сақтау', remove: 'Сақталғандардан өшіру', reset: 'Сүзгілерді тазалау',
    empty: 'Сақтаған мақалаларың осында жиналады.', back: 'Лентаға оралу',
    missing: 'Ештеңе табылмады.', demo: '02-шығарылым', topics: 'Тақырыптар', language: 'Тіл',
    sections: 'Бөлімдер', more: 'Тағы не оқуға болады?', watch: 'Көру',
    article: 'Мақалаға өту', articleLanguage: 'Мақала тілі',
    
    count: n => n + ' мақала'
  },
  en: {
    home: 'Feed', title: 'What would you like to understand?',
    explain: 'Explain', sample: 'What is a calzone?', try: 'Try',
    unknown: 'Scope has no match yet. Try one of the questions above.',
    priority: 'Show first', neutral: 'No preference', detail: 'Read more',
    reason: 'Why this story?', chosen: 'This topic is on in My interests.', pinned: 'You chose to see this topic first.', filtered: 'You filtered by this topic.',
    purpose: 'Ask about a Scope story or choose topics for your feed.',
    answer: 'Read the answer', next: 'Next question', results: 'Search results', others: 'More questions', saved: 'Saved', search: 'Search the journal',
    interests: 'My interests', apply: 'Apply', all: 'Select all',
    preferences: 'Choose the topics in your feed. Your saved stories stay in your bookmarks.',
    required: 'Select at least one topic.', read: 'Read story', close: 'Close',
    save: 'Save', remove: 'Remove bookmark', reset: 'Clear filters',
    empty: 'Stories you bookmark will appear here.', back: 'Back to feed',
    missing: 'No stories match your search.',
    demo: 'Issue 02', topics: 'Topics', language: 'Language', sections: 'Sections',
    more: 'More to read', watch: 'Watch', article: 'Read article',
    articleLanguage: 'Article language', 
    
    count: n => n + (n === 1 ? ' story' : ' stories')
  }
}

const $ = selector => document.querySelector(selector)
const topicKeys = Object.keys(topics).filter(key => key !== 'all')
const reader = $('#reader')
const editor = $('#editor')
const query = $('#query')
const storageKey = 'scope.journal.v1'

// Запоминаем настройки только в этом браузере. Без доступа к хранилищу лента тоже работает.
const browserLanguage = navigator.language.split('-')[0]
let language = Object.hasOwn(locales, browserLanguage) ? browserLanguage : 'en'
let interests = topicKeys
let saved = new Set()
let savedOnly = false
let topic = 'all'
let featuredId = null
let priority = ''
let asked = ''
const question = $('#question')
function answerQuestion() {
  const box = $('#response')
  const text = words[language]
  box.replaceChildren()
  if (!asked) return
  const story = classify(asked)
  const answer = story ? explanations[story.id][{ru:0,en:1,kk:2}[language]] : text.unknown
  box.innerHTML = closeButton() + (story ? `<h2>${story[language].title}</h2>
    <p>${answer}</p><button data-read="${story.id}">${text.detail} ${icon('arrow')}</button>` : `<p>${answer}</p>`)
  box.querySelector('.close').className = 'dismiss'
  box.querySelector('.dismiss').onclick = () => {
    question.value = asked = ''
    answerQuestion()
    question.focus()
  }
}
$('#ask-form').onsubmit = event => {
  event.preventDefault()
  asked = question.value.trim()
  answerQuestion()
}
question.oninput = () => {
  asked = ''
  answerQuestion()
}


try {
  const state = JSON.parse(localStorage.getItem(storageKey))
  if (state) {
    if (Object.hasOwn(locales, state.language)) language = state.language
    const selected = topicKeys.filter(key => state.interests.includes(key) ||
      (key === 'food' && state.interests.includes('space')))
    if (selected.length) interests = selected
    if (interests.includes(state.priority)) priority = state.priority
    saved = new Set(stories.filter(s => state.saved.includes(s.id)).map(s => s.id))
  }
} catch {
  // При повреждённых настройках используем значения по умолчанию.
}

function remember() {
  try {
    const state = { language, interests, priority, saved: [...saved] }
    localStorage.setItem(storageKey, JSON.stringify(state))
  } catch {
    // До перезагрузки страницы выбор остаётся в памяти.
  }
}

function translate() {
  const text = words[language]
  document.documentElement.lang = language
  document.title = 'Scope · ' + text.title
  document.querySelectorAll('[data-text]').forEach(element => {
    element.textContent = text[element.dataset.text]
  })
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.lang === language)
  })
  for (const id of ['topics', 'sections', 'languages']) {
    $('#' + id).setAttribute('aria-label', id === 'languages' ? text.language : text[id])
  }
  question.placeholder = text.sample
  question.setAttribute('aria-label', text.title)
  $('#suggestions').innerHTML = '<span>' + text.try + '</span>' + ['algorithm','calzone','keys'].map(id =>
    `<button type="button" data-example="${id}">${storyById.get(id)[language].title}</button>`).join('')
  answerQuestion()
  query.placeholder = text.search
  $('#preferences').setAttribute('aria-label', text.interests)
  query.setAttribute('aria-label', text.search)
  render()
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#${name}"/></svg>`
}

// Название класса связывает обложку с заметкой независимо от языка.
function cover(story) {
  return `<span aria-hidden="true" class="art ${story.id}"></span>`
}

function bookmark(story) {
  const on = saved.has(story.id)
  const action = on ? words[language].remove : words[language].save
  return `<button class="mark" data-save="${story.id}" aria-pressed="${on}"
    aria-label="${action} — ${story[language].title}">${icon('bookmark')}</button>`
}

function metadata(story) {
  const detail = finished.has(story.id)
    ? `<span class="done-mark">${icon('check')}${readingLabels[language].read}</span>`
    : duration(minutesFor(story))
  return `<span class="meta">${topics[story.topic][language]}<i></i>${detail}</span>`
}

// В центре внимания один вопрос. Кнопки чтения и видео работают отдельно.
function why(story) {
  const t = words[language]
  const cause = topic !== 'all' ? t.filtered : story.topic === priority ? t.pinned : t.chosen
  return `<details class="why"><summary>${t.reason}</summary>${topics[story.topic][language]} · ${cause}
    <button data-settings>${t.interests}</button></details>`
}

function spotlight(story, canChange) {
  const copy = story[language]
  const text = words[language]
  return `<article class="spotlight">
    <div class="question">
      ${metadata(story)}
      <h2 aria-live="polite">${copy.title}</h2>
      <p>${copy.intro}</p>
      <div class="actions">
        <button class="answer" data-read="${story.id}">${text.answer}</button>
        ${canChange ? `<button id="another">${text.next} ${icon('arrow')}</button>` : ''}
      </div>
      ${why(story)}
    </div>
    <div class="visual">
      ${cover(story)}
      ${story.video ? videoButton(story, 'film') : ''}
      ${bookmark(story)}
    </div>
  </article>`
}

function card(story) {
  return `<article class="tile">
    <button class="open" data-read="${story.id}">
      ${cover(story)}
      ${metadata(story)}
      <strong>${story[language].title}</strong>
    </button>
    ${story.video ? videoButton(story, 'tile-video') : ''}
    ${bookmark(story)}
    ${savedOnly || query.value.trim() ? '' : why(story)}
  </article>`
}

// Один запрос ищет по всем переводам, даже если интерфейс на другом языке.
function normalize(text) {
  return text.toLowerCase().replaceAll('ё', 'е')
}

function matches(story, terms) {
  const fields = Object.keys(locales).flatMap(lang => {
    const version = story[lang]
    return [topics[story.topic][lang], version.title, version.intro, version.caption, ...version.paragraphs]
  })
  const haystack = normalize(fields.join(' '))
  return terms.every(term => haystack.includes(term))
}

function render() {
  const text = words[language]
  const terms = normalize(query.value.trim()).split(/\s+/)
  const visibleTopics = savedOnly ? topicKeys : interests
  const list = stories.filter(story =>
    (savedOnly ? saved.has(story.id) : interests.includes(story.topic)) &&
    (topic === 'all' || topic === story.topic) && matches(story, terms)
  )

  $('#home').setAttribute('aria-pressed', !savedOnly)
  $('#saved').setAttribute('aria-pressed', savedOnly)
  $('#saved-count').textContent = saved.size || ''
  const browsing = !savedOnly && !query.value.trim()
  $('#title').textContent = savedOnly ? text.saved : browsing ? text.title : text.results
  $('#purpose').hidden = !browsing
  $('#ask').hidden = !browsing
  if (browsing && priority) list.sort((a,b) => Number(b.topic === priority) - Number(a.topic === priority))
  $('#preferences').hidden = savedOnly
  $('#topics').innerHTML = ['all', ...visibleTopics].map(key =>
    `<button data-topic="${key}" aria-pressed="${key === topic}">${topics[key][language]}</button>`
  ).join('')
  $('#count').textContent = text.count(list.length)
  updateReadingButton(list)
  const feed = $('#feed')
  $('#archive').hidden = true
  $('#earlier').replaceChildren()
  if (!list.length) {
    const noBookmarks = savedOnly && saved.size === 0
    feed.innerHTML = `<div class="empty">
      <p>${noBookmarks ? text.empty : text.missing}</p>
      <button id="reset" class="primary">${noBookmarks ? text.back : text.reset}</button>
    </div>`
    return
  }

  // В поиске и закладках все результаты равноправны.
  if (!browsing) {
    feed.innerHTML = '<div class="gallery">' + list.map(card).join('') + '</div>'
    return
  }
  const first = list.find(item => item.id === featuredId) || list[0]
  const rest = list.filter(item => item !== first)
  feed.innerHTML = spotlight(first, rest.length > 0)
  if (rest.length) {
    $('#archive').hidden = false
    $('#earlier').innerHTML = rest.map(card).join('')
    $('#another').onclick = () => {
      featuredId = list[(list.indexOf(first) + 1) % list.length].id
      render()
      $('#another').focus({preventScroll: true})
    }
  }
}

function closeButton() {
  return `<button class="close" aria-label="${words[language].close}">${icon('close')}</button>`
}

function readStory(story, inSession = false) {
  const labels = readingLabels[language]
  reader.dataset.origin = inSession ? '#reading-plan' : '[data-read="' + story.id + '"]'
  reader.innerHTML = `${cover(story)}${closeButton()}
    <div class="copy">
      <div class="byline">
        ${inSession ? labels.step(session.index + 1, session.ids.length) : metadata(story)}
        <div class="reader-tools">
          <button id="smaller" aria-label="${labels.smaller}">A−</button>
          <button id="larger" aria-label="${labels.larger}">A+</button>
          ${bookmark(story)}
        </div>
      </div>
      ${inSession ? '<progress aria-label="' + labels.step(session.index + 1, session.ids.length) +
        '" value="' + (session.index + 1) + '" max="' + session.ids.length + '"></progress>' : ''}
      <div class="translations" role="group" aria-label="${words[language].articleLanguage}">
        <span>${words[language].articleLanguage}</span>
        <button data-copy="ru" lang="ru" aria-label="Русский">RU</button>
        <button data-copy="kk" lang="kk" aria-label="Қазақша">ҚАЗ</button>
        <button data-copy="en" lang="en" aria-label="English">EN</button>
      </div>
      <div id="article-text"></div>
      ${readingControls(story, inSession)}
    </div>`
  function showText(lang) {
    const copy = story[lang]
    const body = $('#article-text')
    body.lang = lang
    body.innerHTML = `<h2 id="story-title" tabindex="-1">${copy.title}</h2>
      <p class="intro">${copy.intro}</p>
      ${story.video ? videoButton(story, 'inline-clip', lang) : ''}
      ${copy.paragraphs.map(p => '<p>' + p + '</p>').join('')}`
    reader.querySelectorAll('[data-copy]').forEach(button =>
      button.setAttribute('aria-pressed', button.dataset.copy === lang))
  }
  reader.querySelectorAll('[data-copy]').forEach(button => {
    button.onclick = () => showText(button.dataset.copy)
  })
  showText(language)
  bindReader(story, inSession)
  if (!reader.open) reader.showModal()
  reader.scrollTop = 0
  if (inSession) $('#story-title').focus({preventScroll: true})
}

function editInterests() {
  const text = words[language]
  const choices = topicKeys.map(key => `<label>
    <input type="checkbox" value="${key}" ${interests.includes(key) ? 'checked' : ''}>
    ${topics[key][language]}
  </label>`).join('')
  editor.innerHTML = `${closeButton()}<h2 id="settings-title">${text.interests}</h2>
    <p>${text.preferences}</p>
    <div role="group" aria-labelledby="settings-title">
      ${choices}
      <label class="priority">${text.priority}<select id="priority"></select></label>
      <p role="alert"></p>
      <div class="buttons">
        <button type="button" id="select-all">${text.all}</button>
        <button type="button" class="primary" id="apply-topics">${text.apply}</button>
      </div>
    </div>`
  function updateOptions(value) {
    const select = $('#priority')
    const enabled = [...editor.querySelectorAll('input:checked')].map(box => box.value)
    select.replaceChildren(new Option(text.neutral, ''))
    for (const key of enabled) select.add(new Option(topics[key][language], key))
    select.value = enabled.includes(value) ? value : ''
  }
  updateOptions(priority)
  editor.onchange = () => updateOptions($('#priority').value)
  $('#select-all').onclick = () => {
    editor.querySelectorAll('input').forEach(input => input.checked = true)
    updateOptions($('#priority').value)
    $('#editor [role=alert]').textContent = ''
  }
  // Выбор применяется локально, отправка формы на сервер не нужна.
  $('#apply-topics').onclick = () => {
    const selected = [...editor.querySelectorAll('input:checked')].map(input => input.value)
    if (!selected.length) {
      $('#editor [role=alert]').textContent = text.required
      return
    }
    interests = selected
    priority = $('#priority').value
    remember()
    editor.close()
    showSection(false)
  }
  editor.showModal()
}

function showSection(onlySaved) {
  featuredId = null
  savedOnly = onlySaved
  query.value = ''
  topic = 'all'
  render()
}

function toggleBookmark(id) {
  if (saved.has(id)) saved.delete(id)
  else saved.add(id)
  remember()
  render()
  if (reader.open) {
    const story = stories.find(item => item.id === id)
    $('#reader .mark').outerHTML = bookmark(story)
    $('#reader .mark').focus({preventScroll: true})
  } else {
    const target = $('main [data-save="' + id + '"]') || $('#feed button')
    target.focus({preventScroll: true})
  }
}

// События связывают элементы в index.html с функциями выше.
$('#home').onclick = () => showSection(false)
$('#saved').onclick = () => showSection(true)
$('#preferences').onclick = editInterests
$('#reading-plan').onclick = () => displayPlan()
query.oninput = render
document.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  const data = button.dataset
  if (data.example) {
    question.value = asked = storyById.get(data.example)[language].title
    answerQuestion()
  }
  if (button.hasAttribute('data-settings')) editInterests()
  if (data.lang) {
    language = data.lang
    remember()
    translate()
  }
  if (data.topic) {
    featuredId = null
    topic = data.topic
    render()
    $('[data-topic="' + topic + '"]').focus({preventScroll: true})
  }
  if (data.read) readStory(stories.find(item => item.id === data.read))
  if (data.watch) openVideo(storyById.get(data.watch), data.captionLang)
  if (data.save) toggleBookmark(data.save)
  if (button.id === 'reset') {
    showSection(savedOnly && saved.size > 0)
    query.focus()
  }
  if (button.matches('.close')) button.closest('dialog').close()
})

reader.onclose = () => {
  if (document.activeElement === document.body) {
    const previous = $(reader.dataset.origin)
    const target = previous && !previous.hidden ? previous : $('#feed button')
    target.focus({preventScroll: true})
  }
}
for (const dialog of [reader, editor, $('#plan'), $('#cinema')]) {
  dialog.onclick = event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  }
}
document.addEventListener('keydown', event => {
  if ($('dialog[open]')) return
  if ((event.ctrlKey || event.metaKey) && event.code === 'KeyK') {
    event.preventDefault()
    query.focus()
    query.select()
  }
})

translate()

// Ссылка на конкретный материал из эксперимента.
const entry = new URLSearchParams(location.search)
if (Object.hasOwn(locales,entry.get('lang'))) {
  language = entry.get('lang')
  translate()
}
if (storyById.has(entry.get('read'))) readStory(storyById.get(entry.get('read')))
