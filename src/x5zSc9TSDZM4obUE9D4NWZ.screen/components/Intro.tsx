import React, { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

import { PortraitName, TallScene, WideScene } from './Portrait'

/** The introduction sits inside the portrait's landscape, and its key phrases draw on that landscape. */
export function Intro() {
  const reduced = useReducedMotion()
  const block = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const [peek, setPeek] = useState<number | null>(null)
  const active = peek ?? pinned

  const { scrollYProgress } = useScroll({ target: block, offset: ['start end', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-22, 22])

  const phrase = (index: number, text: string) => (
    <button
      type="button"
      aria-pressed={pinned === index}
      onClick={() => setPinned(pinned === index ? null : index)}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setPeek(index)}
      onPointerLeave={() => setPeek(null)}
      onFocus={(event) => event.currentTarget.matches(':focus-visible') && setPeek(index)}
      onBlur={() => setPeek(null)}
      style={{
        backgroundImage: 'linear-gradient(var(--color-lime), var(--color-lime))',
        backgroundSize: active === index ? '100% 1.55em' : '100% 3px',
        backgroundPosition: active === index ? '0 50%' : '0 78%',
      }}
      className="-my-2 cursor-pointer rounded-sm bg-no-repeat px-0.5 py-2 font-medium whitespace-nowrap transition-[background-size,background-position] duration-200 ease-strong motion-reduce:transition-none"
    >
      {text}
    </button>
  )

  return (
    <div
      ref={block}
      className="relative overflow-x-clip lg:flex lg:min-h-[max(860px,56vw)] lg:items-start"
    >
      {/* On narrow screens the portrait's warm light rises behind the text. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[760px] lg:hidden"
        style={{
          background: 'radial-gradient(90% 44% at 85% 55%, rgb(251 222 200 / 0.75), rgb(251 222 200 / 0))',
        }}
      />
      <motion.div style={{ y: drift }} className="absolute inset-0 hidden lg:block">
        <WideScene active={active} />
      </motion.div>

      <motion.div
        initial={reduced ? 'shown' : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, amount: 0.35 }}
        onViewportEnter={() => setPinned(0)}
        variants={{ shown: { transition: { staggerChildren: 0.045 } } }}
        className="relative z-10 px-5 md:px-10 lg:ml-[53%] lg:w-[47%] lg:max-w-[680px] lg:pt-14 lg:pr-10 lg:pl-0 xl:pt-16"
      >
        <motion.p variants={rise} className="text-sm font-medium">
          Meet the Architect
        </motion.p>
        <h2 className="mt-5 font-display text-[42px] leading-[0.98] font-semibold tracking-[-0.02em] md:text-[60px] lg:text-[72px]">
          {['I', 'design', 'by'].map((word) => (
            <Word key={word}>{word}</Word>
          ))}
          <em className="text-orange-ink">
            {['solving', 'real', 'problems.'].map((word) => (
              <Word key={word}>{word}</Word>
            ))}
          </em>
        </h2>
        <motion.svg
          aria-hidden
          viewBox="0 0 220 18"
          variants={{
            hidden: { clipPath: 'inset(0 100% 0 0)' },
            shown: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.3, ease: [0.77, 0, 0.175, 1] } },
          }}
          className="mt-3 w-[180px] text-lime md:w-[220px]"
        >
          <path d="M2 15C60 2 140 0 218 9 140 5 62 8 2 15Z" fill="currentColor" />
        </motion.svg>
        <div className="mt-7 max-w-[56ch] space-y-5 text-[17px] leading-relaxed md:text-lg">
          <motion.p variants={rise}>
            What drew me to UI/UX design was the chance to combine creativity with {phrase(0, 'problem-solving')}. I
            enjoy identifying issues, understanding how {phrase(1, 'people interact')} with digital products and
            finding ways to make those experiences better.
          </motion.p>
          <motion.p variants={rise}>
            For me, the rewarding part is exploring ideas, solving challenges and turning them into experiences that
            feel natural, useful and {phrase(2, 'thoughtfully made')}.
          </motion.p>
        </div>
      </motion.div>

      <div className="relative -mt-10 sm:-mt-16 lg:hidden">
        <TallScene active={active} />
      </div>
      <PortraitName />
    </div>
  )
}

const rise = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] } },
}

function Word({ children }: { children: string }) {
  return (
    <>
      <motion.span variants={rise} className="inline-block">
        {children}
      </motion.span>{' '}
    </>
  )
}
