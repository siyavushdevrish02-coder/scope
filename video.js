const cinema = document.querySelector('#cinema')
let stopFilm = () => {}
let muted = false

function videoButton(story, style, lang = language) {
  const seconds = story.video.seconds
  const length = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
  const label = words[lang].watch + ' · ' + length
  return `<button class="watch ${style}" data-watch="${story.id}" data-caption-lang="${lang}"
      aria-haspopup="dialog" aria-label="${label} — ${story[lang].title}">
    ${icon('play')}
    ${style === 'film' || style === 'inline-clip' ? '<span>' + words[lang].watch + '</span>' : ''}
    <span>${length}</span>
  </button>`
}

const filmWords = {
  ru: ['Пауза','Дальше','Повторить','Перемотка'],
  en: ['Pause','Resume','Replay','Seek'],
  kk: ['Кідірту','Жалғастыру','Қайталау','Уақыт']
}

function openVideo(story, lang) {
  stopFilm()
  const [pause, resume, replay, seek] = filmWords[lang]
  const length = story.video.seconds
  const captions = story[lang].caption.split('|')
  const text = words[lang]
  const soundLabels = {
    ru: ['Отключить озвучку','Включить озвучку','Озвучка недоступна'],
    en: ['Mute narration','Enable narration','Narration unavailable'],
    kk: ['Дыбысты өшіру','Дыбысты қосу','Дыбыс қолжетімсіз']
  }[lang]
  cinema.lang = lang
  cinema.innerHTML = `${closeButton()}
    <canvas width="1440" height="800" aria-hidden="true"></canvas>
    <div class="film-body">
      <div class="timeline">
        <button id="toggle-film"></button>
        <button id="sound"></button>
        <input type="range" min="0" max="${length}" step=".1" value="0" aria-label="${seek}">
        <span></span>
      </div>
      <h2 id="clip-title">${story[lang].title}</h2>
      <p id="subtitle"></p>
      <button class="primary" id="go-to-article">${text.article} ${icon('arrow')}</button>
    </div>`
  $('#cinema .close').setAttribute('aria-label',text.close)
  const toggle = $('#toggle-film')
  const slider = $('#cinema input')
  const canvas = $('#cinema canvas')
  const subtitle = $('#subtitle')
  const timer = $('.timeline span')
  const sound = $('#sound')
  const voice = new Audio()
  let silent = false
  let time = 0
  let playing = false
  let frame, start
  let lastStep = -1
  function updateSound() {
    voice.muted = muted
    sound.title = soundLabels[silent ? 2 : muted ? 1 : 0]
    sound.setAttribute('aria-label',sound.title)
    sound.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 9h4l5-5v16l-5-5H3z"/>
      <path d="${muted || silent ? 'M16 9l6 6m0-6-6 6' : 'M16 8q4 4 0 8M19 5q7 7 0 14'}"/></svg>`
  }
  function startVoice() {
    voice.currentTime = time
    voice.play().then(() => {
      silent = false
      updateSound()
    }).catch(error => {
      if (error.name === 'AbortError' || !canvas.isConnected) return
      silent = true
      updateSound()
    })
  }
  sound.onclick = () => {
    muted = silent ? false : !muted
    updateSound()
    if (playing && (silent || voice.paused)) startVoice()
  }
  // Кадры идут в ритме дисплея. Счётчик и текст обновляются только при изменении.
  function paint() {
    drawScene(canvas,story.id,time)
    const step = Math.floor(time*10)
    if (step === lastStep) return
    lastStep = step
    slider.value = step / 10
    const cue = captions[Math.min(2, Math.floor(time / 5))]
    if (subtitle.textContent !== cue) subtitle.textContent = cue
    const clock = '0:' + String(Math.floor(time)).padStart(2,'0') + ' / 0:15'
    if (timer.textContent !== clock) timer.textContent = clock
  }
  function tick(now) {
    if (!cinema.open || !playing) return
    time = Math.min(length,Math.max(time,(now-start)/1000))
    // Привязываем картинку к речи только при заметном рассинхроне.
    if (!silent && !voice.paused && !voice.seeking && Math.abs(voice.currentTime-time) > .12) {
      time = Math.min(length,voice.currentTime)
      start = now-time*1000
    }
    paint()
    if (time >= length) setPlaying(false)
    else frame = requestAnimationFrame(tick)
  }
  function setPlaying(play) {
    cancelAnimationFrame(frame)
    playing = play
    if (play) {
      if (time >= length) time = 0
      start = performance.now()-time*1000
      startVoice()
      frame = requestAnimationFrame(tick)
    } else voice.pause()
    toggle.textContent = playing ? pause : time >= length ? replay : resume
    paint()
  }
  toggle.onclick = () => setPlaying(!playing)
  slider.oninput = () => {
    time = slider.valueAsNumber
    start = performance.now()-time*1000
    if (!silent) voice.currentTime = time
    if (time >= length || !playing) setPlaying(false)
    else paint()
  }
  function onVisibility() {
    if (document.hidden && playing) setPlaying(false)
  }
  document.addEventListener('visibilitychange',onVisibility)
  stopFilm = () => {
    playing = false
    cancelAnimationFrame(frame)
    voice.pause()
    document.removeEventListener('visibilitychange',onVisibility)
  }
  voice.src = '' + story.id + '-' + lang + '.wav'
  updateSound()
  $('#go-to-article').onclick = () => {
    cinema.close()
    if (!reader.open) readStory(story)
  }
  cinema.showModal()
  cinema.scrollTop = 0
  const scale = Math.min(2,window.devicePixelRatio || 1)
  canvas.width = Math.max(720, Math.round(canvas.clientWidth * scale))
  canvas.height = Math.round(canvas.width * 400/720)
  setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches)
}
cinema.onclose = () => {
  if (cinema.open) return
  stopFilm()
  stopFilm = () => {}
  cinema.replaceChildren()
}
