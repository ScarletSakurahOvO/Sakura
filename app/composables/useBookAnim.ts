// app/composables/useBookAnim.ts
import {
  ref,
  watch,
  nextTick,
  onMounted,
  onUnmounted,
  type ComponentPublicInstance,
  type WatchStopHandle
} from 'vue'
import gsap from 'gsap'

export function useBookAnim(itemCount: number) {
  const CARD_WIDTH = 550
  const CARD_GAP = 20
  const STEP = CARD_WIDTH + CARD_GAP // 单张画布步进距离：570px
  const TOTAL_WIDTH = STEP * itemCount // 循环总周长
  const MIN_BOUND = -2 * STEP // 屏幕外回收边界：-1140px
  const SCROLL_SPEED = 1.1 // 滚轮跟手灵敏度
  const LERP_FACTOR = 0.14 // 跟随顺滑度（0.08 ~ 0.25 之间）

  const isDesktop = ref(false)
  const cardRefs = ref<(HTMLElement | null)[]>([])
  const coverRefs = ref<(HTMLElement | null)[]>([])
  const mobileCoverRefs = ref<(HTMLElement | null)[]>([])
  const leftContentRef = ref<HTMLElement | null>(null)
  const displayIndex = ref(0)
  const isPageTransitioning = useState('isPageTransitioning', () => false)

  const TRIGGER_THRESHOLD = 45 // 书封抵达静态基准位（0px）的触发容差范围
  let activeIndex = 0
  let targetOffset = 0
  let currentOffset = 0
  let isCanvasRevealing = true
  let revealTl: gsap.core.Timeline | null = null
  let mobileObserver: IntersectionObserver | null = null
  let mediaQuery: MediaQueryList | null = null
  let stopTransitionWatch: WatchStopHandle | null = null

  // 收集桌面端灰色画布外层节点
  const setCardRef = (el: Element | ComponentPublicInstance | null, index: number) => {
    cardRefs.value[index] = el instanceof HTMLElement ? el : null
  }

  // 收集桌面端内部书封图片节点
  const setCoverRef = (el: Element | ComponentPublicInstance | null, index: number) => {
    coverRefs.value[index] = el instanceof HTMLElement ? el : null
  }

  // 收集移动端书封外层占位容器节点
  const setMobileCoverRef = (el: Element | ComponentPublicInstance | null, index: number) => {
    mobileCoverRefs.value[index] = el instanceof HTMLElement ? el : null
  }

  const switchLeftContent = (nextIndex: number) => {
    const el = leftContentRef.value
    if (!el) {
      displayIndex.value = nextIndex
      return
    }

    gsap.killTweensOf(el)
    gsap.to(el, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.out',
      onComplete: () => {
        displayIndex.value = nextIndex
        gsap.to(el, {
          opacity: 1,
          duration: 0.28,
          ease: 'power2.out'
        })
      }
    })
  }

  const updateCardsPosition = () => {
    cardRefs.value.forEach((el, index) => {
      if (!el) return
      const rawX = index * STEP + currentOffset
      const wrappedX =
        ((((rawX - MIN_BOUND) % TOTAL_WIDTH) + TOTAL_WIDTH) % TOTAL_WIDTH) + MIN_BOUND
      el.style.transform = `translate3d(${wrappedX}px, 0, 0)`
    })

    if (isCanvasRevealing || itemCount <= 0) return

    const nearestStep = Math.round(-currentOffset / STEP)
    const distanceToAnchor = Math.abs(nearestStep * STEP + currentOffset)
    if (distanceToAnchor <= TRIGGER_THRESHOLD) {
      const matchedIndex = ((nearestStep % itemCount) + itemCount) % itemCount
      if (matchedIndex !== activeIndex) {
        activeIndex = matchedIndex
        switchLeftContent(matchedIndex)
      }
    }
  }

  const handleWheel = (e: WheelEvent) => {
    // 非桌面端或入场动画未结束前拦截处理
    if (!isDesktop.value || isCanvasRevealing) return
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
    targetOffset -= delta * SCROLL_SPEED
  }

  const tick = () => {
    const diff = targetOffset - currentOffset
    if (Math.abs(diff) > 0.05) {
      currentOffset += diff * LERP_FACTOR
      updateCardsPosition()
    } else if (diff !== 0) {
      currentOffset = targetOffset
      updateCardsPosition()
    }
  }

  // 桌面端两段式串行入场动画：先展开灰色画布，再自上而下展开书封
  const playDesktopReveal = () => {
    const cards = cardRefs.value.filter((el): el is HTMLElement => el !== null)
    const covers = coverRefs.value.filter((el): el is HTMLElement => el !== null)
    if (!cards.length || !covers.length) return

    revealTl = gsap.timeline({
      onComplete: () => {
        isCanvasRevealing = false
      }
    })

    revealTl.fromTo(
      cards,
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 0.85,
        ease: 'power3.out'
      }
    )

    revealTl.fromTo(
      covers,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.5,
        ease: 'power3.out'
      }
    )
  }

  // 移动端书封动画：观察外层占位容器，触发内部图片自上而下展开
  const setupMobileReveal = () => {
    const wrappers = mobileCoverRefs.value.filter((el): el is HTMLElement => el !== null)
    if (!wrappers.length) return

    wrappers.forEach((wrapper) => {
      const img = wrapper.querySelector('img')
      if (img) {
        gsap.set(img, { clipPath: 'inset(0 0 100% 0)' })
      }
    })

    mobileObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const wrapper = entry.target as HTMLElement
          mobileObserver?.unobserve(wrapper)

          const img = wrapper.querySelector('img')
          if (!img) return

          gsap.fromTo(
            img,
            { clipPath: 'inset(0 0 100% 0)' },
            {
              clipPath: 'inset(0 0 0% 0)',
              duration: 1.15,
              ease: 'power3.out'
            }
          )
        })
      },
      {
        threshold: 0.05
      }
    )

    wrappers.forEach((wrapper) => mobileObserver?.observe(wrapper))
  }

  // 清理当前运行模式的帧循环、观察器与补间实例
  const cleanupMode = () => {
    revealTl?.kill()
    revealTl = null
    mobileObserver?.disconnect()
    mobileObserver = null
    gsap.ticker.remove(tick)

    const mobileImgs = mobileCoverRefs.value
      .map((el) => el?.querySelector('img') ?? null)
      .filter((el): el is HTMLImageElement => el !== null)

    const targets = [
      ...cardRefs.value,
      ...coverRefs.value,
      ...mobileCoverRefs.value,
      ...mobileImgs,
      leftContentRef.value
    ].filter((el): el is HTMLElement => el !== null)

    if (targets.length) {
      gsap.killTweensOf(targets)
    }
  }

  // 根据当前视口模式初始化对应交互与动效
  const initCurrentMode = async () => {
    cleanupMode()
    await nextTick()

    if (isDesktop.value) {
      isCanvasRevealing = true
      updateCardsPosition()
      gsap.ticker.add(tick)
      playDesktopReveal()
    } else {
      isCanvasRevealing = false
      setupMobileReveal()
    }
  }

  const handleMediaChange = (e: MediaQueryListEvent) => {
    isDesktop.value = e.matches
    if (!isPageTransitioning.value) {
      initCurrentMode()
    }
  }

  onMounted(() => {
    mediaQuery = window.matchMedia('(min-width: 1024px)')
    isDesktop.value = mediaQuery.matches
    mediaQuery.addEventListener('change', handleMediaChange)

    if (isPageTransitioning.value) {
      stopTransitionWatch = watch(isPageTransitioning, (transitioning) => {
        if (!transitioning) {
          stopTransitionWatch?.()
          stopTransitionWatch = null
          initCurrentMode()
        }
      })
    } else {
      initCurrentMode()
    }
  })

  onUnmounted(() => {
    stopTransitionWatch?.()
    mediaQuery?.removeEventListener('change', handleMediaChange)
    cleanupMode()
  })

  return {
    isDesktop,
    setCardRef,
    setCoverRef,
    setMobileCoverRef,
    leftContentRef,
    displayIndex,
    handleWheel
  }
}