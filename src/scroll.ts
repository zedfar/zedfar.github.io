export function initScrollProgress(): void {
  const bar = document.getElementById('scroll-progress') as HTMLDivElement

  function update(): void {
    const scrolled = window.scrollY
    const total = document.documentElement.scrollHeight - window.innerHeight
    bar.style.width = total > 0 ? `${(scrolled / total) * 100}%` : '0%'
  }

  window.addEventListener('scroll', update, { passive: true })
  update()
}

export function initScrollReveal(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  )

  document.querySelectorAll<HTMLElement>('.node').forEach((node, i) => {
    node.style.transitionDelay = `${i * 60}ms`
    observer.observe(node)
  })
}

// Mind Stack layers stack up, and the Build Flow pipeline lights up,
// once each list scrolls into view. With reduced motion (or no JS)
// the lists simply show in their final state.
export function initSectionMotion(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lists = document.querySelectorAll<HTMLElement>('.mind-stack, .flow')
  if (reduce || !('IntersectionObserver' in window)) return

  // On touch screens, a tap on a layer lifts it (keyboard focus does this everywhere)
  if (window.matchMedia('(hover: none)').matches) {
    document.querySelectorAll('.mind-layer').forEach((el) => el.classList.add('tap-lift'))
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.3 }
  )

  lists.forEach((list) => {
    list.classList.add('anim')
    observer.observe(list)
  })
}
