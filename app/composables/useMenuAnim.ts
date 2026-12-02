// app/composables/useMenuAnim.ts
import gsap from 'gsap'

const isDesktopViewport = () => window.matchMedia('(min-width: 1024px)').matches

export function useMenuAnim() {
  // 进场前：桌面端收拢在右侧边缘，移动端收拢在底部边缘
  const onBeforeEnter = (el: Element) => {
    const backdrop = el.querySelector<HTMLElement>('[data-menu-backdrop]')
    const preview = el.querySelector<HTMLElement>('[data-menu-preview]')
    const panel = el.querySelector<HTMLElement>('[data-menu-panel]')
    if (!backdrop || !panel) return

    const isDesktop = isDesktopViewport()
    const navTexts = panel.querySelectorAll('.nav-item-text')
    const orderIndicator = panel.querySelector('.nav-order-indicator')

    gsap.set(backdrop, { opacity: 0 })
    if (preview) {
      gsap.set(preview, { opacity: 0, x: 36, scale: 0.96 })
    }
    gsap.set(panel, {
      clipPath: isDesktop ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)'
    })
    gsap.set(navTexts, { yPercent: 120, opacity: 0 })
    gsap.set(orderIndicator, { opacity: 0 })
  }

  // 打开：桌面端向左铺展，移动端自底边向上升起并依次呼出导航项
  const onEnter = (el: Element, done: () => void) => {
    const backdrop = el.querySelector<HTMLElement>('[data-menu-backdrop]')
    const preview = el.querySelector<HTMLElement>('[data-menu-preview]')
    const panel = el.querySelector<HTMLElement>('[data-menu-panel]')
    if (!backdrop || !panel) {
      done()
      return
    }

    const isDesktop = isDesktopViewport()
    const navTexts = Array.from(panel.querySelectorAll<HTMLElement>('.nav-item-text'))
    const orderIndicator = panel.querySelector<HTMLElement>('.nav-order-indicator')

    const targets: gsap.TweenTarget[] = [backdrop, panel, ...navTexts]
    if (preview) targets.push(preview)
    if (orderIndicator) targets.push(orderIndicator)
    gsap.killTweensOf(targets)

    let triggerTime = 0.24
    if (isDesktop) {
      // 桌面端：计算 "Home" 右侧距离画布左边缘的距离（pl-[40px] + Home 文字宽度）
      const homeRightOffset = (navTexts[0]?.offsetWidth || 265) + 40
      const panelWidth = panel.offsetWidth || (window.innerWidth * 0.5 + 35)
      const remainingRatio = Math.min(0.85, Math.max(0.15, homeRightOffset / panelWidth))
      triggerTime = 1.05 * (1 - Math.cbrt(remainingRatio))
    }

    const panelDuration = isDesktop ? 1.05 : 0.85
    const tl = gsap.timeline({ onComplete: done })

    tl.to(backdrop, {
      opacity: 1,
      duration: panelDuration,
      ease: 'power3.out'
    }, 0)

    if (preview && isDesktop) {
      tl.to(preview, {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: panelDuration,
        ease: 'power3.out'
      }, 0)
    }

    tl.to(panel, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: panelDuration,
      ease: 'power3.out'
    }, 0)

    tl.to(navTexts, {
      yPercent: 0,
      opacity: 1,
      duration: 0.65,
      stagger: isDesktop ? 0 : 0.03,
      ease: 'power3.out'
    }, triggerTime)

    if (orderIndicator) {
      tl.to(orderIndicator, {
        opacity: 1,
        duration: 0.65,
        ease: 'power3.out'
      }, triggerTime + (isDesktop ? 0 : 0.1))
    }
  }

  // 关闭：文字先行淡出，白画布按当前端方向收拢回边缘
  const onLeave = (el: Element, done: () => void) => {
    const backdrop = el.querySelector<HTMLElement>('[data-menu-backdrop]')
    const preview = el.querySelector<HTMLElement>('[data-menu-preview]')
    const panel = el.querySelector<HTMLElement>('[data-menu-panel]')
    if (!backdrop || !panel) {
      done()
      return
    }

    const isDesktop = isDesktopViewport()
    const navTexts = Array.from(panel.querySelectorAll<HTMLElement>('.nav-item-text'))
    const orderIndicator = panel.querySelector<HTMLElement>('.nav-order-indicator')

    const targets: gsap.TweenTarget[] = [backdrop, panel, ...navTexts]
    if (preview) targets.push(preview)
    if (orderIndicator) targets.push(orderIndicator)
    gsap.killTweensOf(targets)

    const leaveDuration = isDesktop ? 1.05 : 0.8
    const textTargets: gsap.TweenTarget[] = [...navTexts]
    if (orderIndicator) textTargets.push(orderIndicator)

    const tl = gsap.timeline({ onComplete: done })

    tl.to(textTargets, {
      opacity: 0,
      duration: isDesktop ? 0.45 : 0.35,
      ease: 'power2.out'
    }, 0)

    tl.to(panel, {
      clipPath: isDesktop ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)',
      duration: leaveDuration,
      ease: 'power3.inOut'
    }, 0)

    if (preview && isDesktop) {
      tl.to(preview, {
        opacity: 0,
        x: 24,
        scale: 0.97,
        duration: leaveDuration,
        ease: 'power3.inOut'
      }, 0)
    }

    tl.to(backdrop, {
      opacity: 0,
      duration: leaveDuration,
      ease: 'power3.inOut'
    }, 0)
  }

  return { onBeforeEnter, onEnter, onLeave }
}