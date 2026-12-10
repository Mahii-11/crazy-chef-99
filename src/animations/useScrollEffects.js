import { gsap, motionOK, SplitText, useGSAP } from './gsap.js'

// Component e shudhu data attribute dilei animation lage:
//   data-split     heading line by line niche theke uthe
//   data-reveal    narom bhabe fade + upore otha
//   data-stagger   bhitorer item gulo ekta ekta kore
//   data-curtain   chobi porda soranor moto khule
//   data-parallax  chobi scroll er cheye dhire sore
//   data-count     number 0 theke gone
export function useScrollEffects(scope) {
  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add(motionOK, () => {
        const q = gsap.utils.selector(scope)
        const once = (trigger, start = 'top 85%') => ({ trigger, start, once: true })

        // Hero: page load e ekbar, tarpor scroll e pichiye jay
        // ei page e element na thakle GSAP warning dey, tai check
        const items = q('[data-hero-item]')
        if (items.length) gsap.from(items, {
          y: 40,
          autoAlpha: 0,
          duration: 1.2,
          delay: 0.5,
          stagger: 0.15,
          ease: 'power3.out',
        })
        gsap.from(q('[data-hero-image]'), { scale: 1.25, duration: 2.2, ease: 'power3.out' })

        const hero = { trigger: q('[data-hero]')[0], start: 'top top', end: 'bottom top', scrub: true }
        gsap.to(q('[data-hero-image]'), { yPercent: 18, ease: 'none', scrollTrigger: hero })
        gsap.to(q('[data-hero-content]'), { yPercent: -25, autoAlpha: 0, ease: 'none', scrollTrigger: hero })

        q('[data-split]').forEach((el) => {
          const isHero = el.dataset.split === 'hero'

          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true, // font load ba resize e abar vag kore
            onSplit: (split) => {
              // italic okkhorer niche r ongsho jeno na kate
              gsap.set(split.masks, { paddingBlock: '0.12em', marginBlock: '-0.12em' })
              return gsap.from(split.lines, {
                yPercent: 120,
                duration: 1.2,
                stagger: 0.12,
                delay: isHero ? 0.2 : 0,
                ease: 'expo.out',
                scrollTrigger: isHero ? undefined : once(el),
              })
            },
          })
        })

        q('[data-reveal]').forEach((el) => {
          gsap.from(el, { y: 50, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: once(el) })
        })

        q('[data-stagger]').forEach((el) => {
          gsap.from(el.children, {
            y: 80,
            autoAlpha: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: once(el),
          })
        })

        q('[data-curtain]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.5,
              ease: 'expo.inOut',
              clearProps: 'clipPath',
              scrollTrigger: once(el, 'top 80%'),
            },
          )
        })

        q('[data-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -8, scale: 1.18 },
            {
              yPercent: 8,
              scale: 1.18,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })

        q('[data-count]').forEach((el) => {
          // "20+" -> 20 ar "+", "2.5" -> ek ghor doshomik
          const [, number, suffix] = el.dataset.count.match(/^([\d.]+)(.*)$/)
          const decimals = number.split('.')[1]?.length ?? 0
          const counter = { value: 0 }
          const end = Number(number)

          gsap.to(counter, {
            value: end,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: () => (el.textContent = counter.value.toFixed(decimals) + suffix),
            scrollTrigger: once(el),
          })
        })

        // Neon: nibhano theke tip tip kore jole uthe
        q('[data-neon]').forEach((el) => {
          gsap
            .timeline({ scrollTrigger: once(el.parentElement, 'top 55%') })
            .set(el, { opacity: 0 }, 0)
            .to(el, {
              keyframes: { opacity: [0, 0.8, 0.1, 0.9, 0.2, 0.2, 1, 0.55, 1] },
              duration: 1.6,
              ease: 'none',
            })
        })

        // Map er pin ekta ekta kore boshe
        const pins = q('[data-pin]')
        if (pins.length) {
          gsap.from(pins, {
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: once(pins[0].ownerSVGElement, 'top 70%'),
          })
        }
      })
    },
    { scope },
  )
}
