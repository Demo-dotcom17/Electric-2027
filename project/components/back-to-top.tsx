'use client'

import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <button type="button" className="inline-flex w-fit min-h-10 flex-row items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent px-3 py-2 text-sm font-medium text-[var(--corporate-green)] transition-colors hover:border-white/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--corporate-green)]" onClick={scrollToTop}>
      <span>Back to Top</span>
      <ArrowUp aria-hidden="true" size={16} strokeWidth={2} />
    </button>
  )
}
