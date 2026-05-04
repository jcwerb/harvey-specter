import Image from 'next/image'
import MobileMenu from './MobileMenu'

const NAV_LINKS = ['About', 'Services', 'Projects', 'News', 'Contact']

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ height: 'var(--hero-h)' }}
    >
      {/* Background photo — fluid zoom via .hero-bg scale */}
      <Image
        src="/hero-bg.png"
        alt="Harvey Specter"
        fill
        className="hero-bg object-cover object-[center_25%]"
        priority
      />

      {/* Gradient blur strip — fades in from transparent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[349px] backdrop-blur-[10px]"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black)',
          maskImage: 'linear-gradient(to bottom, transparent, black)',
        }}
      />

      {/* Navigation */}
      <nav
        className="absolute top-0 left-0 right-0 flex items-center justify-between py-6"
        style={{ paddingLeft: 'var(--hero-px)', paddingRight: 'var(--hero-px)' }}
      >
        <span className="font-semibold text-base text-black tracking-[-0.04em] capitalize">
          H.Studio
        </span>
        <div className="hidden md:flex items-center gap-14">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-semibold text-base text-black tracking-[-0.04em] capitalize hover:opacity-70 transition-opacity"
            >
              {link}
            </a>
          ))}
        </div>
        <button className="hidden md:inline-flex items-center justify-center bg-black text-white text-sm font-medium tracking-[-0.04em] px-4 py-3 rounded-full">
          Let&apos;s talk
        </button>
        <MobileMenu />
      </nav>

      {/* Hero content */}
      <div
        className="absolute"
        style={{
          top: 'var(--hero-content-top)',
          left: 'var(--hero-px)',
          right: 'var(--hero-px)',
        }}
      >
        {/* Label + name */}
        <div>
          <div className="flex justify-center">
            <span className="font-mono text-white mix-blend-overlay uppercase text-sm leading-[1.1]">
              [ Hello i&apos;m ]
            </span>
          </div>
          <p
            className="font-medium text-white mix-blend-overlay text-center capitalize whitespace-pre-wrap w-full"
            style={{
              fontSize: 'var(--hero-name-fs)',
              lineHeight: '0.84',
              letterSpacing: '-0.07em',
            }}
          >
            {`Harvey   Specter`}
          </p>
        </div>

        {/* Description + CTA */}
        <div style={{ marginTop: 'var(--hero-desc-mt)' }}>
          <div
            className="flex flex-col gap-[17px] w-[294px]"
            style={{ marginLeft: 'clamp(24.5px, calc(24.5px + 0.993 * (100vw - 375px)), 1082px)' }}
          >
            <p className="font-bold italic uppercase text-sm leading-[1.1] tracking-[-0.04em] text-[#1f1f1f]">
              H.Studio is a{' '}
              <span className="font-normal not-italic">full-service</span>{' '}
              creative studio creating beautiful digital experiences and
              products. We are an{' '}
              <span className="font-normal not-italic">award winning</span>{' '}
              desing and art group specializing in branding, web design and
              engineering.
            </p>
            <button className="self-start bg-black text-white text-sm font-medium tracking-[-0.04em] px-4 py-3 rounded-full">
              Let&apos;s talk
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
