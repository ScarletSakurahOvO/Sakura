<!-- app/components/sections/about/AfterHours.vue -->
<script setup lang="ts">
import { afterHoursImages } from '@/data/after'
</script>

<template>
  <!-- 移动端收紧至约首屏一半多一点的高度并居中排布；桌面端完整保留 1440x1363 错位拼贴画布 -->
  <section
    class="relative flex min-h-[62dvh] w-full flex-col justify-center bg-[#F3F3F2] px-[24px] py-[56px] text-[#141414] sm:px-[48px] sm:py-[72px] lg:block lg:h-[1363px] lg:min-h-0 lg:min-w-[1440px] lg:p-0"
  >
    <!-- 1. 桌面端右上双图组：总高 410px，top-[145px] 使底边（494px）距标题（554px）严格为 60px -->
    <div class="hidden lg:absolute lg:top-[145px] lg:right-[96px] lg:block lg:w-[610px]">
      <!-- 主图（左上） -->
      <figure class="relative z-10 h-[267px] w-[492px] overflow-hidden bg-[#E5E5E3]">
        <img
          :src="afterHoursImages.topPrimary.src"
          :alt="afterHoursImages.topPrimary.alt"
          class="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </figure>

      <!-- 辅图（右下交叠） -->
      <figure
        class="relative z-20 -mt-[64px] ml-auto h-[207px] w-[310px] overflow-hidden bg-[#DCDCD9]"
      >
        <img
          :src="afterHoursImages.topSecondary.src"
          :alt="afterHoursImages.topSecondary.alt"
          class="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </figure>
    </div>

    <!-- 2. 中央大字号标题 -->
    <div class="lg:absolute lg:top-[554px] lg:left-1/2 lg:-translate-x-1/2 lg:whitespace-nowrap">
      <p
        class="whitespace-nowrap text-center text-[13.5vw] leading-none tracking-[-0.02em] text-[#111111] select-none sm:text-[11.5vw] lg:text-[160px]"
      >
        <!-- After：单独使用 Cormorant Upright -->
        <span class="mr-[0.18em] font-['Cormorant_Upright',serif] text-[1.06em] font-medium">
          <span>After</span>
        </span>

        <!-- Hours：单独使用 Google Sans Flex -->
        <span class="font-['Google_Sans_Flex',sans-serif] font-light">
          <span>Hours</span>
        </span>
      </p>
    </div>

    <!-- 3. 桌面端左下双图组 -->
    <div class="hidden lg:absolute lg:top-[794px] lg:left-[60px] lg:block lg:w-[610px]">
      <!-- 主图（左上） -->
      <figure class="relative z-20 h-[284px] w-[456px] overflow-hidden bg-[#E5E5E3]">
        <img
          :src="afterHoursImages.bottomPrimary.src"
          :alt="afterHoursImages.bottomPrimary.alt"
          class="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </figure>

      <!-- 辅图（右下交叠） -->
      <figure
        class="relative z-10 -mt-[56px] ml-auto h-[196px] w-[316px] overflow-hidden bg-[#DCDCD9]"
      >
        <img
          :src="afterHoursImages.bottomSecondary.src"
          :alt="afterHoursImages.bottomSecondary.alt"
          class="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </figure>
    </div>

    <!-- 4. 随笔文案：移动端按每句话的中心轴线居中对齐，桌面端恢复右下左对齐 -->
    <div
      class="mt-[32px] text-center sm:mt-[40px] lg:absolute lg:top-[734px] lg:right-[96px] lg:mt-0 lg:w-[610px] lg:text-left"
    >
      <p
        class="font-['Cormorant_Upright','PingFang_SC','Noto_Sans_SC',serif] text-[14px] font-medium leading-[1.6] tracking-[0.04em] text-[#1C1C1C] sm:text-[16px] lg:leading-normal"
      >
        <span class="block">在学业之外的时间</span>
        <span class="block">我都会在 kazumi 或者是 bilibili 上</span>
        <span class="block">去追我喜欢的番，看看故事里的人物和我们过着哪些不一样的生活</span>
      </p>
    </div>

    <!-- 5. 移动端 2×2 图片网格（仅在 <1024px 视口展示） -->
    <div class="mt-[40px] grid grid-cols-2 gap-[12px] sm:mt-[52px] sm:gap-[16px] lg:hidden">
      <figure class="aspect-[16/11] w-full overflow-hidden bg-[#E5E5E3]">
        <img
          :src="afterHoursImages.topPrimary.src"
          :alt="afterHoursImages.topPrimary.alt"
          class="h-full w-full object-cover"
        />
      </figure>

      <figure class="aspect-[16/11] w-full overflow-hidden bg-[#DCDCD9]">
        <img
          :src="afterHoursImages.topSecondary.src"
          :alt="afterHoursImages.topSecondary.alt"
          class="h-full w-full object-cover"
        />
      </figure>

      <figure class="aspect-[16/11] w-full overflow-hidden bg-[#E5E5E3]">
        <img
          :src="afterHoursImages.bottomPrimary.src"
          :alt="afterHoursImages.bottomPrimary.alt"
          class="h-full w-full object-cover"
        />
      </figure>

      <figure class="aspect-[16/11] w-full overflow-hidden bg-[#DCDCD9]">
        <img
          :src="afterHoursImages.bottomSecondary.src"
          :alt="afterHoursImages.bottomSecondary.alt"
          class="h-full w-full object-cover"
        />
      </figure>
    </div>
  </section>
</template>