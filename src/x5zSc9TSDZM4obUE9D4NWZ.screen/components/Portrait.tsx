import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'

import tall480 from '../assets/architect-tall-480.webp'
import tall750 from '../assets/architect-tall-750.webp'
import wide1300 from '../assets/architect-wide-1300.webp'
import wide1678 from '../assets/architect-wide-1678.webp'

const ALT = 'Illustrated portrait of Shreyas sitting on mountain rocks at sunset, with a ribbon of light behind him.'

type SceneProps = { active: number | null }

/** From large screens up: one landscape across the whole section, the open sky left for the text. */
export function WideScene({ active }: SceneProps) {
  return (
    <div className="absolute bottom-0 left-[35%] aspect-[1678/937] h-[84%] -translate-x-[35%] xl:left-[42%] xl:h-full xl:-translate-x-[42%] [mask-image:linear-gradient(to_bottom,transparent,#000_13%,#000_80%,transparent_97%)]">
      <img
        loading="lazy"
        src={wide1678}
        srcSet={`${wide1300} 1300w, ${wide1678} 1678w`}
        sizes="(min-width: 1536px) 100vw, (min-width: 1280px) 1540px, 1294px"
        alt={ALT}
        className="size-full object-cover"
      />
      {/* Shade behind the name, and brighter mist behind the text. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(38% 54% at 11% 92%, rgb(25 24 23 / 0.9), rgb(25 24 23 / 0.62) 55%, rgb(25 24 23 / 0)), radial-gradient(36% 48% at 74% 42%, rgb(247 243 233 / 0.92), rgb(247 243 233 / 0.7) 55%, rgb(247 243 233 / 0))',
        }}
      />
      <Drawings
        active={active}
        size={[1678, 937]}
        weight={3}
        thread="M430 310C480 298 515 318 550 357C580 392 625 425 670 468C725 525 780 605 830 673C870 728 910 775 960 793C1010 808 1050 814 1090 809C1190 797 1290 765 1380 740C1450 722 1540 722 1620 749L1670 773"
        tangle="scale(1.22)"
        touch={[505, 568]}
        anchors={[
          [550, 357, 36, 42],
          [730, 543, 40, 52],
          [960, 793, 62, 20],
        ]}
      />
    </div>
  )
}

/** Below that, the upright portrait, its edges fading into the page under the text. */
export function TallScene({ active }: SceneProps) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[720px] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,#000_10%,#000_84%,transparent_99%)] sm:[mask-image:linear-gradient(to_bottom,transparent,#000_10%,#000_84%,transparent_99%),linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <img
        loading="lazy"
        src={tall750}
        srcSet={`${tall480} 480w, ${tall750} 750w`}
        sizes="(min-width: 720px) 720px, 100vw"
        alt={ALT}
        className="size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgb(25 24 23 / 0) 37%, rgb(25 24 23 / 0.62) 52%, rgb(25 24 23 / 0.86) 82%)',
        }}
      />
      <Drawings
        active={active}
        size={[750, 937]}
        weight={4}
        thread="M350 310C400 298 435 318 470 357C500 392 545 425 590 468C645 525 700 605 750 673"
        tangle="translate(-16 -5) scale(1.17)"
        touch={[425, 568]}
        anchors={[
          [470, 357, 32, 38],
          [590, 468, 38, 37],
          [694, 593, 30, 41],
        ]}
      />
    </div>
  )
}

export function PortraitName() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 aspect-[4/5] max-w-[720px] sm:mx-auto lg:right-auto lg:left-0 lg:mx-0 lg:aspect-auto lg:h-full lg:w-[42%]">
      <div className="absolute inset-x-0 bottom-[17%] px-5 text-white sm:px-28 lg:bottom-[18%] lg:px-10">
        <p className="font-display text-[44px] leading-[0.88] font-semibold tracking-[-0.02em] md:text-[60px]">
          Shreyas
          <br />
          Pawar
          <span aria-hidden className="text-lime">
            .
          </span>
        </p>
        <p className="mt-3 text-[15px] font-medium md:text-base">UI/UX, Product and Website Designer</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <li className="flex items-center gap-1.5 whitespace-nowrap">
            <MapPin aria-hidden strokeWidth={1.75} className="size-4" />
            Kolhapur, India
          </li>
          <li className="flex items-center gap-1.5 whitespace-nowrap">
            <GraduationCap aria-hidden strokeWidth={1.75} className="size-4" />
            B.Sc. Agriculture
          </li>
        </ul>
      </div>
    </div>
  )
}

type DrawingsProps = SceneProps & {
  size: [number, number]
  weight: number
  /** The line of the ribbon, which light travels along. */
  thread: string
  tangle: string
  touch: [number, number]
  /** x, y and handle direction for each point on the ribbon. */
  anchors: number[][]
}

/** What each phrase draws: a tangle pulled straight, a touch at the hand, handles on the ribbon. */
function Drawings({ active, size, weight, thread, tangle, touch, anchors }: DrawingsProps) {
  const reduced = useReducedMotion()
  const draw = (index: number, order = 0) => ({
    initial: false,
    animate: { pathLength: active === index ? 1 : 0, opacity: active === index ? 1 : 0 },
    transition: {
      duration: reduced ? 0 : 0.3,
      delay: reduced || active !== index ? 0 : order * 0.12,
      ease: [0.77, 0, 0.175, 1],
    },
  })
  const [x, y] = touch
  const square = weight * 4

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${size[0]} ${size[1]}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute inset-0 size-full"
    >
      <path
        d={thread}
        pathLength={1}
        stroke="#fff6df"
        strokeWidth={weight * 1.2}
        strokeDasharray="0.1 0.9"
        className="animate-light opacity-90 motion-reduce:hidden"
      />

      <g transform={tangle} strokeWidth="2.75">
        <motion.path
          {...draw(0)}
          stroke="#191817"
          d="M404 152c14-44 62-52 62-20s-46 36-40 4 54-42 60-10-38 38-30 8 34-24 56-24"
        />
        <motion.path {...draw(0, 1.5)} stroke="#f36b21" d="M512 110h72" />
        <motion.circle {...draw(0, 3)} cx="594" cy="110" r="8" stroke="#191817" fill="#b7ef39" />
      </g>

      {[7, 12, 17].map((r, i) => (
        <motion.circle
          key={r}
          {...draw(1, i)}
          cx={x}
          cy={y}
          r={r * weight}
          stroke={i === 0 ? '#b7ef39' : '#f36b21'}
          strokeWidth={weight * (1.2 - i * 0.25)}
        />
      ))}

      <motion.path {...draw(2)} d={thread} stroke="#191817" strokeWidth={weight * 0.7} />
      {anchors.map(([ax, ay, dx, dy], i) => (
        <React.Fragment key={ax}>
          <motion.path
            {...draw(2, i)}
            d={`M${ax - dx} ${ay - dy}L${ax + dx} ${ay + dy}`}
            stroke="#191817"
            strokeWidth={weight * 0.6}
          />
          <motion.rect
            {...draw(2, i)}
            x={ax - square / 2}
            y={ay - square / 2}
            width={square}
            height={square}
            fill="#b7ef39"
            stroke="#191817"
            strokeWidth={weight * 0.7}
          />
        </React.Fragment>
      ))}
    </svg>
  )
}
