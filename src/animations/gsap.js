import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export const motionOK = '(prefers-reduced-motion: no-preference)'
export { gsap, ScrollTrigger, SplitText, useGSAP }
