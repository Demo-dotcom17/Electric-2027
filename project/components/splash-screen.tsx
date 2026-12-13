'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

const SPLASH_SESSION_KEY = 'omkar-splash-shown'

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SPLASH_SESSION_KEY)) return
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, 'true')
      setIsVisible(true)
    } catch {
      setIsVisible(true)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div className="site-splash" onAnimationEnd={() => setIsVisible(false)}>
      <div className="site-splash__logo-plate">
        <Image
          src="/images/omkar-wordmark.png"
          alt="Omkar Electricals"
          width={1755}
          height={896}
          priority
          className="h-auto w-full"
        />
      </div>
    </div>
  )
}
