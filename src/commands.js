document.addEventListener('DOMContentLoaded', () => {
  const palette = document.querySelector('#palette')
  const trigger = document.querySelector('#commands')
  const items = [...palette.querySelectorAll('[data-key]')]
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
    document.querySelectorAll('.combo').forEach(key => { key.textContent = 'Ctrl K' })
  }

  function toggle() {
    if (palette.open) return palette.close()
    palette.showModal()
    items[0].focus()
  }

  trigger.addEventListener('click', toggle)
  palette.addEventListener('click', event => {
    if (event.target === palette) {
      const { left, right, top, bottom } = palette.getBoundingClientRect()
      if (event.clientX >= left && event.clientX <= right &&
          event.clientY >= top && event.clientY <= bottom) return
    } else if (!event.target.closest('a, button')) return

    palette.close()
    if (event.target.closest('[data-key="D"]')) document.querySelector('#theme-toggle').click()
  })

  document.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.shiftKey) return
    if (event.metaKey || event.ctrlKey) {
      if (event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!event.repeat) toggle()
      }
      return
    }
    if (event.key === 'Escape') document.activeElement.closest('.tool, main a')?.blur()
    if (!palette.open) return
    const item = items.find(el => el.dataset.key === event.key.toUpperCase())
    if (item) {
      event.preventDefault()
      item.click()
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const index = items.indexOf(document.activeElement)
      const step = event.key === 'ArrowDown' ? 1 : -1
      items[(Math.max(0, index) + step + items.length) % items.length].focus()
    }
  })
})
