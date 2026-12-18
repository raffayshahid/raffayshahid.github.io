(() => {
  const root = document.documentElement
  const system = matchMedia('(prefers-color-scheme: dark)')
  let preference
  try { preference = localStorage.getItem('theme') } catch {}

  function apply() {
    const automatic = system.matches ? 'dark' : 'light'
    root.dataset.theme = ['dark', 'light'].includes(preference) ? preference : automatic
  }

  apply()
  system.addEventListener('change', apply)
  document.addEventListener('click', event => {
    if (!event.target.closest('#theme-toggle')) return
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark'
    apply()
    try { localStorage.setItem('theme', preference) } catch {}
  })
})()
