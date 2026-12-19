(() => {
  let ticking, finishWink, greeting

  window.addEventListener('load', () => {
    const portrait = document.querySelector('.portrait')
    if (!portrait || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    greeting = setTimeout(() => {
      if (document.hidden) return
      portrait.classList.add('greeting')
      setTimeout(() => portrait.classList.remove('greeting'), 800)
    }, 2000)
  }, { once: true })

  function show(city) {
    hide()
    const time = city.querySelector('time')
    const clock = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/' + city.dataset.zone,
      hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
    })
    function update() {
      time.textContent = clock.format(new Date()).toLowerCase()
    }
    update()
    city.setAttribute('aria-expanded', 'true')
    const center = city.offsetLeft + city.offsetWidth / 2
    const limit = city.offsetParent.clientWidth - time.offsetWidth
    time.style.left = Math.max(0, Math.min(center - time.offsetWidth / 2, limit)) + 'px'
    ticking = setInterval(update, 1000)
  }

  function hide() {
    clearInterval(ticking)
    document.querySelector('.city[aria-expanded="true"]')?.setAttribute('aria-expanded', 'false')
  }

  document.addEventListener('pointerover', event => {
    if (event.pointerType === 'mouse' && event.target.matches('.city')) show(event.target)
  })
  document.addEventListener('pointerout', event => {
    if (event.pointerType === 'mouse' && event.target.matches('.city')) hide()
  })
  document.addEventListener('focusin', event => {
    if (event.target.matches('.city')) show(event.target)
  })
  document.addEventListener('focusout', hide)
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hide()
  })
  document.addEventListener('click', event => {
    const city = event.target.closest('.city')
    if (city) show(city)
    else hide()

    const portrait = event.target.closest('.portrait')
    if (!portrait) return
    clearTimeout(greeting)
    portrait.classList.remove('greeting')
    portrait.classList.add('winking')
    clearTimeout(finishWink)
    finishWink = setTimeout(() => portrait.classList.remove('winking'), 320)
  })
})()
