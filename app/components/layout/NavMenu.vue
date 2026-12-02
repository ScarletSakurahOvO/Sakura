<!-- app/components/layout/NavMenu.vue -->
<script setup lang="ts">
import NavImage from '~/components/layout/NavImage.vue'
import { navItems } from '~/data/common'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const { onBeforeEnter, onEnter, onLeave } = useMenuAnim()
const route = useRoute()

// 仅在桌面端（>=1024px）挂载左侧悬停预览图，避免移动端加载多余资源
const isDesktop = ref(false)
let mediaQuery: MediaQueryList | null = null

const updateDesktopState = (e: MediaQueryList | MediaQueryListEvent) => {
  isDesktop.value = e.matches
}

onMounted(() => {
  mediaQuery = window.matchMedia('(min-width: 1024px)')
  isDesktop.value = mediaQuery.matches
  mediaQuery.addEventListener('change', updateDesktopState)
})

onUnmounted(() => {
  mediaQuery?.removeEventListener('change', updateDesktopState)
})

// 根据当前路由匹配激活索引，确保移动端无悬停时也能高亮所在页面
const getRouteIndex = () => {
  const matchedIndex = navItems.findIndex((item) => item.to === route.path)
  return matchedIndex !== -1 ? matchedIndex : 0
}

const activeIndex = ref(getRouteIndex())

watch(
  () => [props.open, route.path] as const,
  ([isOpen]) => {
    if (isOpen) {
      activeIndex.value = getRouteIndex()
    }
  }
)

const handleNavClick = (item: typeof navItems[number]) => {
  if (!item.to) return
  if (route.path === item.to) {
    emit('close')
    return
  }
  navigateTo(item.to)
}
</script>

<template>
  <Transition
    :css="false"
    @before-enter="onBeforeEnter"
    @enter="onEnter"
    @leave="onLeave"
  >
    <div
      v-if="open"
      class="fixed inset-0 z-20 overflow-hidden"
    >
      <!-- 无色轻度磨砂玻璃遮罩 -->
      <div
        data-menu-backdrop
        class="absolute inset-0 backdrop-blur-[5px] will-change-[opacity]"
      ></div>

      <!-- 左侧预览图组件（仅桌面端挂载） -->
      <NavImage
        v-if="isDesktop"
        data-menu-preview
        :items="navItems"
        :active-index="activeIndex"
      />

      <!-- 白色导航画布：移动端全宽并留出顶部导航栏，桌面端恢复右半屏 -->
      <div
        data-menu-panel
        class="absolute right-0 bottom-0 flex h-[calc(100dvh-92px)] w-full flex-col justify-between bg-white px-[24px] pt-[36px] pb-[32px] will-change-[clip-path] sm:h-[calc(100dvh-108px)] sm:px-[48px] sm:pt-[44px] sm:pb-[40px] lg:block lg:h-[calc(100vh-140px)] lg:w-[calc(50vw+35px)] lg:pt-[34px] lg:pr-0 lg:pb-0 lg:pl-[40px]"
      >
        <!-- 静态导航项 -->
        <nav
          @mouseleave="activeIndex = getRouteIndex()"
          class="flex flex-col items-start gap-y-[10px]"
        >
          <span
            v-for="(item, index) in navItems"
            :key="item.label"
            class="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
          >
            <span
              @mouseenter="activeIndex = index"
              @click="handleNavClick(item)"
              :class="activeIndex === index ? 'text-[#8A6D67]' : 'text-[#D5D6D0]'"
              class="nav-item-text block cursor-pointer font-['Google_Sans_Flex'] text-[48px] font-medium leading-none select-none transition-colors duration-300 will-change-transform sm:text-[64px] lg:text-[80px] xl:text-[96px]"
            >
              {{ item.label }}
            </span>
          </span>
        </nav>

        <!-- 进度指示器 -->
        <div class="nav-order-indicator mt-[40px] flex flex-col items-start select-none lg:mt-[92px]">
          <span class="font-['Google_Sans_Flex'] text-[18px] font-medium leading-none text-[#8A6D67] sm:text-[20px] lg:text-[24px]">
            Order
          </span>
          <div class="relative mt-[6px] flex items-center gap-x-[3px]">
            <!-- 5 个空心圆点轨道 -->
            <span
              v-for="n in 5"
              :key="n"
              class="h-[10px] w-[10px] rounded-full border border-[#8A6D67]"
            ></span>
            <!-- 水平平滑移动的实心指示圆点 -->
            <span
              :style="{ transform: `translateX(calc(${activeIndex} * (100% + 3px)))` }"
              class="pointer-events-none absolute left-0 top-0 h-[10px] w-[10px] rounded-full bg-[#8A6D67] transition-transform duration-300 ease-out"
            ></span>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>