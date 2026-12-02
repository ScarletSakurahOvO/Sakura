<script setup lang="ts">
import { ref } from 'vue'
import { heroData } from '~/data/home'

const frameRef = ref<HTMLElement | null>(null)
const cardRef = ref<HTMLElement | null>(null)

// 挂载首页主视觉与后方线框的 2D 鼠标视差动画
useHomeAnim(cardRef, frameRef)
</script>

<template>
  <main class="w-full bg-[#F9F5EE]">
    <!-- 第一屏：Hero 区域 -->
    <section
      class="sticky top-0 z-0 flex h-dvh w-full flex-col justify-between overflow-hidden px-[24px] pt-[88px] pb-[28px] sm:px-[48px] sm:pt-[108px] sm:pb-[44px] lg:block lg:h-screen lg:min-h-[740px] lg:p-0"
    >
      <!-- 1. 页面主标题区域 -->
      <div
        class="order-1 flex flex-col items-start lg:absolute lg:left-[60px] lg:top-[150px]"
      >
        <h1
          class="font-['Cormorant_Upright',_serif] text-[46px] leading-none text-black select-none sm:text-[68px] lg:text-[84px] xl:text-[96px]"
        >
          <span
            v-for="(line, index) in heroData.titleLines"
            :key="index"
            :class="index === 1 ? 'ml-[2px] lg:ml-[4px]' : ''"
            class="block"
          >
            {{ line }}
          </span>
        </h1>
        <p
          class="mt-[8px] ml-[4px] font-['Cormorant_Upright',_serif] text-[13px] leading-none tracking-wider text-[#5E3D3B] uppercase select-none sm:mt-[10px] sm:text-[14px] lg:ml-[8px] lg:text-[15px]"
        >
          {{ heroData.subtitle }}
        </p>
      </div>

      <!-- 2. 介绍文区域 -->
      <div
        class="order-3 flex flex-col items-start lg:absolute lg:left-[60px] lg:top-[490px]"
      >
        <p
          class="font-['Cormorant_Upright',_serif] text-[13px] leading-none tracking-wider text-[#5E3D3B] uppercase sm:text-[14px] lg:text-[15px]"
        >
          {{ heroData.aboutLabel }}
        </p>
        <p
          v-for="(line, index) in heroData.aboutLines"
          :key="index"
          :class="index === 0 ? 'mt-[8px] sm:mt-[10px]' : 'mt-[4px]'"
          class="font-['Cormorant_Upright'] text-[14px] leading-normal text-black sm:text-[16px] lg:leading-snug"
        >
          {{ line }}
        </p>
      </div>

      <!-- 3. 左下角标语文案 -->
      <p
        class="order-4 font-['Cormorant_Upright'] text-[14px] leading-snug text-black sm:text-[16px] lg:absolute lg:left-[60px] lg:bottom-[106px]"
      >
        {{ heroData.slogan }}
      </p>

      <!-- 4. 右侧主视觉插画与图注区域 -->
      <figure
        class="order-2 w-full max-w-[500px] sm:max-w-[540px] lg:max-w-none"
      >
        <div
          class="pr-[12px] pb-[12px] lg:absolute lg:right-[60px] lg:top-[150px] lg:pr-[24px] lg:pb-[24px]"
        >
          <div
            class="relative aspect-[750/459] w-full lg:w-[46vw] lg:max-w-[620px] xl:h-[459px] xl:w-[750px] xl:max-w-none"
          >
            <!-- 后方线框：反方向 2D 视差位移 -->
            <div
              ref="frameRef"
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 z-0 border border-[#906E6C]"
            ></div>

            <!-- 前方插画容器：正向 2D 视差位移 -->
            <div
              ref="cardRef"
              class="absolute left-[12px] top-[12px] z-10 h-full w-full overflow-hidden bg-neutral-100 shadow-sm lg:left-[24px] lg:top-[24px]"
            >
              <img
                :src="heroData.heroImage.src"
                :alt="heroData.heroImage.alt"
                width="750"
                height="459"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                class="h-full w-full object-cover object-[65%_center] select-none lg:object-center"
              />
            </div>
          </div>
        </div>

        <!-- 右下角图片信息与时间 -->
        <figcaption
          class="mt-[16px] flex flex-col items-end font-['Montserrat',_sans-serif] text-[12px] leading-none text-[#5E3D3B] uppercase select-none sm:mt-[20px] sm:text-[14px] lg:absolute lg:right-[60px] lg:bottom-[106px] lg:mt-0 lg:text-[15px] xl:text-[16px]"
        >
          <span>{{ heroData.caption.figure }}</span>
          <time class="mt-[6px] lg:mt-[8px]">{{ heroData.caption.timestamp }}</time>
        </figcaption>
      </figure>
    </section>
  </main>
</template>