// app/composables/useHomeAnim.ts
import gsap from 'gsap'

export function useHomeAnim(
  cardRef: Ref<HTMLElement | null>,
  frameRef: Ref<HTMLElement | null>
) {
  let mm: gsap.MatchMedia | null = null

  onMounted(() => {
    if (!cardRef.value || !frameRef.value) return

    mm = gsap.matchMedia()

    // 仅在桌面端视口（>=1024px）且具备悬停精确指针（鼠标/触控板）时启用视差
    mm.add('(min-width: 1024px) and (hover: hover) and (pointer: fine)', () => {
      const cardEl = cardRef.value
      const frameEl = frameRef.value
      if (!cardEl || !frameEl) return

      const moveCardX = gsap.quickTo(cardEl, 'x', { duration: 0.6, ease: 'power2.out' })
      const moveCardY = gsap.quickTo(cardEl, 'y', { duration: 0.6, ease: 'power2.out' })
      const moveFrameX = gsap.quickTo(frameEl, 'x', { duration: 0.6, ease: 'power2.out' })
      const moveFrameY = gsap.quickTo(frameEl, 'y', { duration: 0.6, ease: 'power2.out' })

      const handleMouseMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2
        const ny = (e.clientY / window.innerHeight - 0.5) * 2

        // 前方插画容器：正向 2D 视差位移
        moveCardX(nx * 14)
        moveCardY(ny * 10)

        // 后方线框：反方向 2D 视差位移
        moveFrameX(-nx * 14)
        moveFrameY(-ny * 10)
      }

      const handleMouseLeave = () => {
        moveCardX(0)
        moveCardY(0)
        moveFrameX(0)
        moveFrameY(0)
      }

      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      document.addEventListener('mouseleave', handleMouseLeave)

      // 媒体查询不再匹配时注销事件并清除残留位移
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseleave', handleMouseLeave)
        gsap.set([cardEl, frameEl], { clearProps: 'transform' })
      }
    })
  })

  onUnmounted(() => {
    mm?.revert()
  })
}