'use client'

import { useState } from 'react'
import Image from 'next/image'

const NAV_LINKS = ['About', 'Services', 'Projects', 'News', 'Contact']

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        className="md:hidden size-6"
        aria-label="Open navigation"
        onClick={() => setOpen(true)}
      >
        <Image src="/hamburger.svg" alt="" width={24} height={24} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black md:hidden">
          <div className="flex items-center justify-between px-4 py-6">
            <span className="font-semibold text-base text-white tracking-[-0.04em] capitalize">
              H.Studio
            </span>
            <button
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
              className="size-6 text-white flex items-center justify-center text-2xl leading-none"
            >
              ✕
            </button>
          </div>

          <nav className="flex flex-col gap-2 px-4 mt-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="font-semibold text-4xl text-white tracking-[-0.04em] capitalize py-3 border-b border-white/10 hover:opacity-70 transition-opacity"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="mt-auto px-4 pb-10">
            <button className="bg-white text-black text-sm font-medium tracking-[-0.04em] px-4 py-3 rounded-full">
              Let&apos;s talk
            </button>
          </div>
        </div>
      )}
    </>
  )
}
