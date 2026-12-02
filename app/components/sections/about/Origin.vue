<!-- app/components/sections/about/Origin.vue -->
<script setup lang="ts">
import jiezhi from './jiezhi.vue'
</script>

<template>
  <!-- 统一外层画布：上半部分为全幅雾林背景图，下半部分按 150×700 梯形图左边高度（495px）延展米色画布 -->
  <section
    class="relative w-full bg-[#F9F5EE] select-none font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif]"
  >
    <!-- 1. 顶部全幅背景图区域 -->
    <div class="relative h-[65dvh] w-full overflow-hidden bg-[#E6E6E6] sm:h-[76dvh] lg:h-screen">
      <img
        src="/images/about/about5.webp"
        alt="From China Love you"
        class="h-full w-full object-cover object-center"
      />

      <!-- 双行标题：移动端等比缩小并整体居中对齐，桌面端恢复错落定位 -->
      <div
        class="absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 px-[24px] text-center text-[44px] font-normal leading-[1.02] tracking-[-0.02em] text-[#5C5F61] sm:px-[48px] sm:text-[68px] lg:top-[18vh] lg:left-[28vw] lg:w-auto lg:translate-x-0 lg:translate-y-0 lg:px-0 lg:text-left lg:text-[96px] lg:leading-[0.95]"
      >
        <h2>
          <span class="block">
            <span class="font-['Cormorant_Upright','PingFang_SC','Noto_Sans_SC',serif] font-semibold">From</span>
            <span class="ml-[0.22em] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] font-normal">China</span>
          </span>
          <span class="mt-[0.12em] block lg:mt-[0.06em] lg:ml-[2.55em]">
            <span class="font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] font-normal">Love</span>
            <span class="ml-[0.15em] font-['Cormorant_Upright','PingFang_SC','Noto_Sans_SC',serif] font-semibold">you</span>
          </span>
        </h2>
      </div>
    </div>

    <!-- 2. 延展米色画布区域：移动端自然纵向衔接（节制在上、组合画布在下）；桌面端 495px 双栏底部对齐 -->
    <div class="relative z-10 flex w-full flex-col bg-[#F9F5EE] lg:h-[495px] lg:flex-row lg:items-end">
      <!-- 米色标题区：移动端在背景图下方居中展示，桌面端恢复左侧 538px 栏 -->
      <div
        class="flex w-full flex-col items-center justify-center bg-[#F9F5EE] px-[24px] pt-[56px] pb-[64px] text-center sm:px-[48px] sm:pt-[72px] sm:pb-[84px] lg:h-full lg:w-[538px] lg:shrink-0 lg:items-start lg:py-0 lg:pr-0 lg:pl-[136px] lg:text-left"
      >
        <!-- 双层错位主标题：使用 inline-grid 同格叠放锁定基准 -->
        <div class="relative inline-grid leading-none">
          <span
            aria-hidden="true"
            class="col-start-1 row-start-1 translate-x-[3px] translate-y-[2px] whitespace-nowrap text-[40px] font-medium tracking-[0.04em] text-[#DFD5CD] sm:translate-x-[4px] sm:translate-y-[3px] sm:text-[52px] lg:translate-x-[8px] lg:translate-y-[6px] lg:text-[64px]"
          >
            节制
          </span>
          <h2
            class="relative col-start-1 row-start-1 whitespace-nowrap text-[40px] font-medium tracking-[0.04em] text-[#8A6D67] sm:text-[52px] lg:text-[64px]"
          >
            节制
          </h2>
        </div>

        <!-- 副标题 -->
        <p class="mt-[14px] text-[12px] font-normal tracking-[0.02em] text-[#333333] lg:mt-[18px]">
          这是我的七美德之首，也是我的做事风格
        </p>
      </div>

      <!-- 梯形图片 + 纯白画布浮层组件：移动端紧随节制模块下方，桌面端向上突出 205px 覆盖背景图 -->
      <jiezhi class="w-full" />
    </div>
  </section>
</template>