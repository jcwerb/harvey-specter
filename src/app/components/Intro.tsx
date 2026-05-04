import type { CSSProperties } from 'react'

const bigText: CSSProperties = {
  fontSize: 'clamp(32px, calc(9.5px + 6.01vw), 96px)',
  lineHeight: '0.84',
  letterSpacing: '-0.08em',
  fontWeight: 300,
}

export default function Intro() {
  return (
    <section
      id="about"
      style={{
        paddingTop: 'clamp(48px, calc(22.65px + 6.76vw), 120px)',
        paddingBottom: 'clamp(48px, calc(22.65px + 6.76vw), 120px)',
        paddingLeft: 'var(--hero-px)',
        paddingRight: 'var(--hero-px)',
      }}
    >
      {/* Label + horizontal rule */}
      <div className="flex flex-col gap-3 items-end mb-6">
        <span className="font-mono text-[#1f1f1f] text-sm leading-[1.1] uppercase">
          [ 8+ years in industry ]
        </span>
        <div className="w-full h-px bg-[#1f1f1f]" />
      </div>

      {/* Text block */}
      <div className="flex flex-col gap-2 relative">

        {/* Line 1: "A creative director /" — 001 above on mobile, inline-right on desktop */}
        <div className="flex flex-col items-center gap-3 md:flex-row md:items-start md:gap-3">
          <p
            className="order-2 md:order-1 font-light uppercase text-black text-center md:text-left whitespace-pre"
            style={bigText}
          >
            {`A creative director   /`}
          </p>
          <span className="order-1 md:order-2 font-mono text-[#1f1f1f] text-sm leading-[1.1] md:mt-1">
            001
          </span>
        </div>

        {/* Line 2: Photographer */}
        <p
          className="font-light uppercase text-black text-center md:text-left"
          style={{
            ...bigText,
            paddingLeft: 'clamp(0px, calc(-75.4px + 20.1vw), 214px)',
          }}
        >
          Photographer
        </p>

        {/* Line 3: Born & raised — & in Playfair italic */}
        <p
          className="font-light uppercase text-black text-center md:text-left"
          style={{
            ...bigText,
            paddingLeft: 'clamp(0px, calc(-214.9px + 57.3vw), 610px)',
          }}
        >
          Born{' '}
          <span style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic', fontWeight: 400 }}>
            &amp;
          </span>
          {' '}raised
        </p>

        {/* Line 4: on the south side */}
        <p
          className="font-light uppercase text-black text-center md:text-left"
          style={bigText}
        >
          on the south side
        </p>

        {/* Line 5: of chicago. */}
        <p
          className="font-light uppercase text-black text-center md:text-left"
          style={{
            ...bigText,
            paddingLeft: 'clamp(0px, calc(-213.5px + 56.9vw), 606px)',
          }}
        >
          of chicago.
        </p>

        {/* [ creative freelancer ] — below on mobile, absolute bottom-right on desktop */}
        <span className="md:hidden font-mono text-[#1f1f1f] text-sm leading-[1.1] uppercase text-center">
          [ creative freelancer ]
        </span>
        <span className="hidden md:block absolute right-0 bottom-0 font-mono text-[#1f1f1f] text-sm leading-[1.1] uppercase whitespace-nowrap">
          [ creative freelancer ]
        </span>

      </div>
    </section>
  )
}
