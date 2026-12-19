(() => {
  if (!navigator.clipboard?.writeText) return

  let reset
  document.addEventListener('click', async event => {
    const link = event.target.closest('a[href^="mailto:"]')
    if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    try {
      await navigator.clipboard.writeText(link.href.slice('mailto:'.length))
    } catch {
      location.href = link.href
      return
    }

    const status = document.querySelector('[role="status"]')
    document.body.classList.add('copied')
    status.textContent = 'Email address copied'
    clearTimeout(reset)
    reset = setTimeout(() => {
      document.body.classList.remove('copied')
      status.textContent = ''
    }, 1800)
  })
})()
