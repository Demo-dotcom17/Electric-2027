'use client'

import { useEffect, useRef, useState } from 'react'

const statistics = [
  { target: 700, label: 'Happy clients' },
  { target: 255, label: 'Locations' },
  { target: 970, label: 'Projects' },
  { target: 45, label: 'Professionals' },
]

function getCurrentMonthYear() {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function CurrentMonthSubtitle() {
  const [monthYear, setMonthYear] = useState('')

  useEffect(() => {
    const updateMonthYear = () => setMonthYear(getCurrentMonthYear())
    updateMonthYear()

    const intervalId = window.setInterval(updateMonthYear, 60_000)
    return () => window.clearInterval(intervalId)
  }, [])

  return <>A look at the organizations we serve, as of {monthYear}.</>
}

export function ReachStatistics() {
  const gridRef = useRef<HTMLDivElement>(null)
  const hasStartedRef = useRef(false)
  const [values, setValues] = useState(() => statistics.map(() => 0))

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || hasStartedRef.current) return

    let animationFrame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || hasStartedRef.current) return

      hasStartedRef.current = true
      observer.disconnect()

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setValues(statistics.map(({ target }) => target))
        return
      }

      const duration = 1600
      const startTime = performance.now()
      const animate = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const easedProgress = 1 - Math.pow(1 - progress, 4)
        setValues(statistics.map(({ target }) => Math.min(target, Math.round(target * easedProgress))))

        if (progress < 1) animationFrame = window.requestAnimationFrame(animate)
      }

      animationFrame = window.requestAnimationFrame(animate)
    }, { threshold: 0.2 })

    observer.observe(grid)

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div ref={gridRef} className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-slate-200 pt-8 text-center md:grid-cols-4">
      {statistics.map((statistic, index) => (
        <div key={statistic.label}>
          <p className="text-3xl font-medium text-slate-900 md:text-4xl">{values[index]}+</p>
          <p className="mt-2 text-sm text-slate-600 md:text-base">{statistic.label}</p>
        </div>
      ))}
    </div>
  )
}
