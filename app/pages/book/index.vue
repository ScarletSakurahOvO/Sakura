<!-- app/pages/book/index.vue -->
<script setup lang="ts">
import { bookList } from '~/data/book'
import { useBookAnim } from '~/composables/useBookAnim'

useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap'
    }
  ]
})

const {
  isDesktop,
  setCardRef,
  setCoverRef,
  setMobileCoverRef,
  leftContentRef,
  displayIndex,
  handleWheel
} = useBookAnim(bookList.length)

const currentBook = computed(() => bookList[displayIndex.value] ?? bookList[0])

// 仅在桌面端拦截原生滚轮驱动横向循环轨道，移动端保留自然纵向滚动
const onWheel = (e: WheelEvent) => {
  if (!isDesktop.value) return
  e.preventDefault()
  handleWheel(e)
}
</script>

<template>
  <main
    class="relative min-h-dvh w-full bg-[#F9F5EE] lg:h-screen lg:overflow-hidden"
    @wheel="onWheel"
  >
    <!-- 桌面端视图（>=1024px）：保持原有左右分栏与倾斜循环画布 -->
    <template v-if="isDesktop">
      <div
        ref="leftContentRef"
        class="absolute left-[60px] top-[140px] z-10 font-['Montserrat']"
      >
        <!-- 左侧标题 -->
        <p class="text-[64px] font-normal leading-none text-black">
          {{ currentBook?.title }}
        </p>

        <!-- 左侧自勉 -->
        <p class="mt-[18px] max-w-[440px] text-[20px] font-normal leading-normal text-black">
          {{ currentBook?.intro }}
        </p>

        <!-- 左侧状态 -->
        <div class="mt-[60px] grid grid-cols-[auto_1fr] items-center gap-x-[40px] gap-y-[32px]">
          <span class="text-[20px] font-normal leading-none text-[#969695]">类型</span>
          <div class="flex items-center gap-x-[12px] text-[20px] font-normal leading-none text-black">
            <span v-for="tag in currentBook?.tags" :key="tag">{{ tag }}</span>
          </div>

          <span class="text-[20px] font-normal leading-none text-[#969695]">阅读时间</span>
          <span class="text-[20px] font-normal leading-none text-black">
            {{ currentBook?.readDate }}
          </span>

          <span class="text-[20px] font-normal leading-none text-[#969695]">进度</span>
          <div class="flex items-center gap-x-[8px]">
            <div class="h-[15px] w-[137px] border border-[#856B64]">
              <div
                class="h-full bg-[#856B64] transition-all duration-300"
                :style="{ width: `${currentBook?.progress ?? 0}%` }"
              ></div>
            </div>
            <span class="text-[15px] font-normal leading-none text-[#969695]">
              {{ currentBook?.progress ?? 0 }}%
            </span>
          </div>
        </div>

        <!-- 左侧个人理解 -->
        <div
          v-if="currentBook?.excerpt?.some(Boolean)"
          class="mt-[47px] text-[20px] font-normal leading-normal text-black"
        >
          <p v-for="(line, index) in currentBook?.excerpt" :key="index">
            {{ line }}
          </p>
        </div>
      </div>

      <div
        class="pointer-events-none absolute -bottom-[480px] right-[235px] h-[760px] w-[550px] origin-top-left -rotate-[50deg]"
      >
        <!-- 合体后的单张书籍展示画布 -->
        <div
          v-for="(book, index) in bookList"
          :key="book.id"
          :ref="(el) => setCardRef(el, index)"
          style="clip-path: inset(0 100% 0 0)"
          class="absolute left-0 top-0 flex h-[760px] w-[550px] items-center justify-center bg-[#E3E2DF] will-change-transform"
        >
          <img
            :ref="(el) => setCoverRef(el, index)"
            :src="book.cover"
            :alt="book.title"
            draggable="false"
            style="clip-path: inset(0 0 100% 0)"
            class="h-[680px] w-[470px] select-none object-cover"
          />
        </div>
      </div>
    </template>

    <!-- 移动端与平板视图（<1024px）：文字与竖排去底色封面成组纵向排列 -->
    <div
      v-else
      class="flex w-full flex-col gap-y-[72px] px-[24px] pt-[104px] pb-[72px] font-['Montserrat'] sm:gap-y-[88px] sm:px-[48px] sm:pt-[124px] sm:pb-[96px]"
    >
      <article
        v-for="(book, index) in bookList"
        :key="book.id"
        class="flex flex-col items-start"
      >
        <!-- 书籍标题 -->
        <h2 class="text-[32px] font-normal leading-tight text-black sm:text-[40px]">
          {{ book.title }}
        </h2>

        <!-- 书籍自勉 -->
        <p class="mt-[12px] max-w-[540px] text-[15px] font-normal leading-relaxed text-black sm:mt-[14px] sm:text-[16px]">
          {{ book.intro }}
        </p>

        <!-- 阅读状态 -->
        <div class="mt-[28px] grid grid-cols-[auto_1fr] items-center gap-x-[24px] gap-y-[16px] sm:mt-[32px] sm:gap-x-[32px] sm:gap-y-[20px]">
          <span class="text-[14px] font-normal leading-none text-[#969695] sm:text-[15px]">类型</span>
          <div class="flex flex-wrap items-center gap-x-[10px] text-[14px] font-normal leading-none text-black sm:text-[15px]">
            <span v-for="tag in book.tags" :key="tag">{{ tag }}</span>
          </div>

          <span class="text-[14px] font-normal leading-none text-[#969695] sm:text-[15px]">阅读时间</span>
          <span class="text-[14px] font-normal leading-none text-black sm:text-[15px]">
            {{ book.readDate }}
          </span>

          <span class="text-[14px] font-normal leading-none text-[#969695] sm:text-[15px]">进度</span>
          <div class="flex items-center gap-x-[8px]">
            <div class="h-[12px] w-[116px] border border-[#856B64] sm:h-[13px] sm:w-[130px]">
              <div
                class="h-full bg-[#856B64] transition-all duration-300"
                :style="{ width: `${book.progress ?? 0}%` }"
              ></div>
            </div>
            <span class="text-[13px] font-normal leading-none text-[#969695] sm:text-[14px]">
              {{ book.progress ?? 0 }}%
            </span>
          </div>
        </div>

        <!-- 个人理解 -->
        <div
          v-if="book.excerpt?.some(Boolean)"
          class="mt-[24px] max-w-[540px] space-y-[4px] text-[14px] font-normal leading-relaxed text-black sm:mt-[28px] sm:text-[15px]"
        >
          <p v-for="(line, lineIndex) in book.excerpt" :key="lineIndex">
            {{ line }}
          </p>
        </div>

        <!-- 竖排去底色书封：外层负责占位与视口观察，内层图片执行裁切动画 -->
        <div
          :ref="(el) => setMobileCoverRef(el, index)"
          class="mt-[28px] aspect-[470/680] w-full max-w-[320px] sm:mt-[36px] sm:max-w-[380px]"
        >
          <img
            :src="book.cover"
            :alt="book.title"
            draggable="false"
            style="clip-path: inset(0 0 100% 0)"
            class="h-full w-full select-none object-cover"
          />
        </div>
      </article>
    </div>
  </main>
</template>