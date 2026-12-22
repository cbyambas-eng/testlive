let lenis

export function setLenis(instance) {
  lenis = instance
}

export function scrollToTarget(target, { immediate = false } = {}) {
  if (target == null) {
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    return
  }

  const node = typeof target === 'string' ? document.getElementById(target) : target
  if (!node) return false

  if (lenis) lenis.scrollTo(node, { immediate })
  else node.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' })
  return true
}
