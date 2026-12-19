(() => {
  const root = document.documentElement
  root.dataset.theme = 'light'

  document.addEventListener('click', event => {
    if (!event.target.closest('#theme-toggle')) return
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  })
})()
