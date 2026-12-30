// Enhance the same native disclosures on the Hugo docs and the website.
// Summary and the links still work with JavaScript disabled.
export function bindCatalogMenu(menu) {
  const trigger = menu.querySelector('summary')
  const desktop = window.matchMedia('(min-width: 64rem)')
  const events = new AbortController()
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: events.signal })
  let timer
  let hovered = false
  function close() {
    clearTimeout(timer)
    hovered = false
    menu.open = false
  }
  listen(menu, 'pointerenter', event => {
    if (!desktop.matches || event.pointerType !== 'mouse') return
    clearTimeout(timer)
    if (!menu.open) {
      hovered = true
      menu.open = true
    }
  })
  listen(menu, 'pointerleave', event => {
    if (hovered && event.pointerType === 'mouse') timer = setTimeout(close, 140)
  })
  listen(trigger, 'click', event => {
    if (hovered && event.detail) {
      event.preventDefault()
      hovered = false
    }
  })
  listen(menu, 'click', event => {
    if (event.target.closest('a')) close()
  })
  listen(menu, 'keydown', event => {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return
    event.preventDefault()
    hovered = false
    menu.open = true
    const links = [...menu.querySelectorAll('a')]
    const index = links.indexOf(document.activeElement)
    const next = event.key === 'ArrowDown' ? index + 1 : (index < 0 ? -1 : index - 1)
    links[(next + links.length) % links.length].focus()
  })
  listen(document, 'keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      const restore = menu.contains(document.activeElement)
      close()
      if (restore) trigger.focus()
    }
  })
  for (const type of ['pointerdown', 'focusin']) {
    listen(document, type, event => {
      if (menu.open && !menu.contains(event.target)) close()
    })
  }
  listen(desktop, 'change', close)
  listen(window, 'blur', close)
  return () => {
    clearTimeout(timer)
    events.abort()
  }
}
