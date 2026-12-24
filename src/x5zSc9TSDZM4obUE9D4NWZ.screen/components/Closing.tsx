import React from 'react'
import { Phone } from 'lucide-react'

import closingTall from '../assets/closing-tall.jpg'
import closingWide from '../assets/closing-wide.jpg'
import { DownloadResume } from './closing/DownloadResume'
import { FooterTrail } from './closing/FooterTrail'
import { SocialLinks } from './closing/SocialLinks'
import { Wordmark } from './closing/Wordmark'

export function Closing({ email, resumeUrl }: { email: string; resumeUrl: string }) {
  return (
    /* The two flat colours continue the artwork's own top and bottom edges. */
    <div className="relative bg-[#111218]">
      <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-[72px] bg-[#fdf2f1]">
        {/* Cover the hairlines a fractional section height would leave at either edge. */}
        <span aria-hidden className="absolute inset-x-0 -top-px h-1 bg-[#fdf2f1]" />
        <span aria-hidden className="absolute inset-x-0 -bottom-px h-1 bg-[#111218]" />
        <div className="absolute inset-x-0 top-0 z-10 flex flex-col items-center px-5 pt-14 text-center lg:pt-16">
          <p className="text-sm font-medium">The Next World</p>
          <h2
            id="contact-title"
            className="mt-5 font-display text-[clamp(2.75rem,13vw,3.375rem)] leading-[0.92] font-bold tracking-[-0.025em] md:text-[76px] lg:text-[104px]"
          >
            <span className="block">Let's build</span>
            <em className="block">
              something <span className="text-orange-ink">meaningful.</span>
            </em>
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed md:mt-8 md:max-w-none md:text-lg">
            Have a project, opportunity or idea in mind? I'd love to hear about it.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2.5 md:flex-row md:gap-5">
            <a
              href={PHONE}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-orange px-5 text-[15px] font-semibold whitespace-nowrap text-charcoal transition-[background-color,transform] duration-150 ease-strong hover:bg-[#ff8038] active:scale-[0.98] md:px-7 md:text-base"
            >
              <Phone aria-hidden strokeWidth={1.75} className="size-5" />
              Call Me About Opportunities
            </a>
            <DownloadResume url={resumeUrl} />
          </div>
          <a
            href={PHONE}
            className="mt-2 inline-flex h-11 items-center gap-2 text-[15px] font-medium whitespace-nowrap underline decoration-transparent underline-offset-[6px] transition-colors duration-150 ease-strong hover:decoration-orange"
          >
            <Phone aria-hidden strokeWidth={1.75} className="size-4" />
            +91 88883 76084
          </a>
        </div>
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={closingWide}
            width={1376}
            height={768}
          />
          <img
            loading="lazy"
            width={768}
            height={1376}
            src={closingTall}
            alt="The same traveller on a rocky ridge, looking towards the sun setting behind layered mountains."
            className="block h-auto w-full pt-[182px] md:pt-[332px] lg:pt-[282px]"
          />
        </picture>
      </section>

      {/* The artwork already ends in night, so the footer starts on its last dark stretch. */}
      <footer className="relative z-10 mt-[-24vw] px-5 pb-8 text-white md:mt-[-10vw] md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <FooterTrail />

          <div className="mt-12 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between">
            <div className="text-[15px] leading-relaxed">
              <p className="max-w-[30ch] lg:max-w-none">UI/UX Designer, Product Designer and Website Designer</p>
              <p className="mt-1 text-white/70">Kolhapur, Maharashtra, India</p>
            </div>
            <SocialLinks email={email} />
          </div>

          <Wordmark className="mt-10 md:mt-14" />

          <div className="mt-8 flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
            <p className="text-sm text-white/70">© {new Date().getFullYear()} Shreyas Pawar. All rights reserved.</p>
            <p className="font-display text-xl leading-tight font-medium italic">
              Designed with curiosity. Built with intention.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

const PHONE = 'tel:+918888376084'
