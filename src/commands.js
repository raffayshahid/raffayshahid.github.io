document.addEventListener('DOMContentLoaded', () => {
  const palette = document.querySelector('#palette')
  const trigger = document.querySelector('#commands')
  const search = palette.querySelector('input')
  const items = [...palette.querySelectorAll('[data-search]')]
  let results, active
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
    document.querySelectorAll('.combo').forEach(key => { key.textContent = 'Ctrl K' })
  }

  function select(item) {
    active?.setAttribute('aria-selected', 'false')
    active = item
    if (!item) return search.removeAttribute('aria-activedescendant')
    item.setAttribute('aria-selected', 'true')
    search.setAttribute('aria-activedescendant', item.id)
    item.scrollIntoView({ block: 'nearest' })
  }

  function filter() {
    const query = search.value.trim().toLowerCase()
    for (const item of items) {
      item.hidden = !item.dataset.search.includes(query) && item.id.toLowerCase() !== query
    }
    results = items.filter(item => !item.hidden)
    palette.querySelector('.empty').hidden = results.length > 0
    select(results.find(item => item.id.toLowerCase() === query) || results[0])
  }

  search.addEventListener('input', filter)
  search.addEventListener('keydown', event => {
    if (event.isComposing || !active) return
    if (event.key === 'Enter') {
      event.preventDefault()
      active.click()
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      select(results[(results.indexOf(active) + step + results.length) % results.length])
    }
  })
  palette.addEventListener('pointermove', event => {
    const item = event.target.closest('[data-search]')
    if (item && item !== active) select(item)
  })

  function toggle() {
    if (palette.open) return palette.close()
    search.value = ''
    filter()
    palette.showModal()
    search.focus()
  }

  trigger.addEventListener('click', toggle)
  palette.addEventListener('click', event => {
    if (event.target === palette) {
      const { left, right, top, bottom } = palette.getBoundingClientRect()
      if (event.clientX >= left && event.clientX <= right &&
          event.clientY >= top && event.clientY <= bottom) return
    } else if (!event.target.closest('a, button')) return

    palette.close()
    if (event.target.closest('#D')) document.querySelector('#theme-toggle').click()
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
  })
})
