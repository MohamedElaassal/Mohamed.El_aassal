import { ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

export function useAnimations() {
  const lenis = ref<Lenis | null>(null)

  // Initialize smooth scrolling

  const initSmoothScroll = () => {
    lenis.value = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    function raf(time: number) {
      lenis.value?.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }

  // Hero animations
  const animateHero = () => {
    const tl = gsap.timeline()

    tl.from('.hero-background', {
      scale: 1.1,
      duration: 2,
      ease: 'power2.out',
    })
      .from(
        '.hero-avatar',
        {
          y: 100,
          opacity: 0,
          duration: 1,
          ease: 'back.out(1.7)',
        },
        '-=1.5',
      )
      .from(
        '.hero-greeting',
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.8',
      )
      .from(
        '.hero-name',
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.6',
      )
      .from(
        '.hero-title',
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.6',
      )
      .from(
        '.hero-subtitle',
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.6',
      )
      .from(
        '.hero-cta',
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
        },
        '-=0.4',
      )
      .from(
        '.hero-social',
        {
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
        },
        '-=0.3',
      )
  }

  // Section animations with ScrollTrigger
  const animateSection = (selector: string, direction: 'up' | 'down' | 'left' | 'right' = 'up') => {
    const transforms = {
      up: { y: 100 },
      down: { y: -100 },
      left: { x: -100 },
      right: { x: 100 },
    }

    gsap.from(selector, {
      ...transforms[direction],
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: selector,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    })
  }

  // Stagger animations for cards/items
  const animateCards = (selector: string) => {
    gsap.from(`${selector} > *`, {
      y: 80,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: selector,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    })
  }

  // Floating animation for elements
  const addFloatAnimation = (selector: string) => {
    gsap.to(selector, {
      y: -20,
      duration: 2,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })
  }

  // Rotate animation for elements
  const addRotateAnimation = (selector: string) => {
    gsap.to(selector, {
      rotation: 360,
      duration: 20,
      ease: 'none',
      repeat: -1,
    })
  }

  // Parallax effect
  const addParallax = (selector: string, speed: number = 0.5) => {
    gsap.to(selector, {
      yPercent: -50 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: selector,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  }

  // Magnetic effect for buttons
  const addMagneticEffect = (selector: string) => {
    const elements = document.querySelectorAll(selector)

    elements.forEach((element) => {
      element.addEventListener('mouseenter', () => {
        gsap.to(element, {
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out',
        })
      })

      element.addEventListener('mouseleave', () => {
        gsap.to(element, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        })
      })

      element.addEventListener('mousemove', (e) => {
        if (!(e instanceof MouseEvent)) return
        const rect = element.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2

        gsap.to(element, {
          x: x * 0.1,
          y: y * 0.1,
          duration: 0.3,
          ease: 'power2.out',
        })
      })

      element.addEventListener('mouseleave', () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.3)',
        })
      })
    })
  }

  // Text reveal animation
  const animateTextReveal = (selector: string) => {
    const elements = document.querySelectorAll(selector)

    elements.forEach((element) => {
      const text = element.textContent
      element.innerHTML = ''

      if (text) {
        const chars = text.split('')
        chars.forEach((char) => {
          const span = document.createElement('span')
          span.textContent = char === ' ' ? '\u00A0' : char
          span.style.display = 'inline-block'
          element.appendChild(span)
        })

        gsap.from(`${selector} span`, {
          y: 100,
          opacity: 0,
          duration: 0.5,
          stagger: 0.02,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: selector,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
      }
    })
  }

  // Cleanup
  const cleanup = () => {
    lenis.value?.destroy()
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }

  return {
    initSmoothScroll,
    animateHero,
    animateSection,
    animateCards,
    addFloatAnimation,
    addRotateAnimation,
    addParallax,
    addMagneticEffect,
    animateTextReveal,
    cleanup,
  }
}
