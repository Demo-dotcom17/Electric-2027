'use client'

import { useEffect, useState } from 'react'

const partnerBrands = [
  {
    name: 'Schneider Electric',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-v1q25nRWtmd6e0xqFSRzl34DMuHIrk.png',
  },
  {
    name: 'Wipro Lighting',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lfzmslC71fgt1Rip7urj4zYRWUflLc.png',
  },
  {
    name: 'Larsen & Toubro',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QJa4tsxcYw2JPMOKPOSeSQ8cvH79WN.png',
  },
  {
    name: 'KEI Wires & Cables',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ORgwmNDA0awXNBn4nNQMAHQJxjNhym.png',
  },
  {
    name: 'Orient Electric',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nN5mSpi4dRUIBuRRCqL16bCdOzLtUm.png',
  },
  {
    name: 'Goldmedal',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1PqzT8sZSch2KSs6GQo9nmKFP7awqI.png',
  },
  {
    name: 'Bosch',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-jlwm9WVdk0CMo4wy8VQrszlvh9rogR.png',
  },
  {
    name: 'Crompton',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EQ196w9QoT7mxVZREjT3W328p5gCL2.png',
  },
  {
    name: 'Philips',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9alKJrsQD5d6faiH1pZ5nwwijDI1RI.png',
  },
  {
    name: 'Havells',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gk5fLokzp0gW3PNXHPu0Yq9Wm9q94c.png',
  },
]

function BrandGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      className="trusted-partners__group"
      aria-hidden={duplicate || undefined}
    >
      {partnerBrands.map((brand) => (
        <li className="trusted-partners__card" key={brand.name}>
          <img
            src={brand.src}
            alt={duplicate ? '' : brand.name}
            width="240"
            height="140"
            loading="eager"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  )
}

export function TrustedBrands() {
  const [motionReady, setMotionReady] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [hasMotionOverride, setHasMotionOverride] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => {
      setPrefersReducedMotion(preference.matches)
      setIsPaused(preference.matches)
      setHasMotionOverride(false)
      setMotionReady(true)
    }

    updatePreference()
    preference.addEventListener('change', updatePreference)

    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  const motionEnabled = motionReady && (!prefersReducedMotion || hasMotionOverride)

  return (
    <section
      className="trusted-partners"
      aria-labelledby="trusted-partners-title"
      data-motion-enabled={motionEnabled}
    >
      <div className="trusted-partners__container">
        <h2 className="trusted-partners__title" id="trusted-partners-title">
          Trusted Brands &amp; Partners
        </h2>
        <p className="trusted-partners__description">
          We proudly partner with leading electrical brands to deliver reliable,
          high-quality, and industry-standard solutions.
        </p>

        <div
          className="trusted-partners__viewport"
          role="region"
          aria-label="Electrical brand partners"
          tabIndex={0}
        >
          <div
            className="trusted-partners__track"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            <BrandGroup />
            <BrandGroup duplicate />
          </div>
        </div>

        <div className="trusted-partners__controls">
          <button
            type="button"
            className="trusted-partners__motion-control"
            aria-label={isPaused ? 'Resume logo movement' : 'Pause logo movement'}
            aria-pressed={isPaused}
            onClick={() => {
              if (prefersReducedMotion && isPaused) {
                setHasMotionOverride(true)
              }
              setIsPaused((paused) => !paused)
            }}
          >
            {isPaused ? 'Resume motion' : 'Pause motion'}
          </button>
        </div>
      </div>
    </section>
  )
}
