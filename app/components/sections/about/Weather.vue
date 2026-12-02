<!-- app/components/sections/about/Weather.vue -->
<script setup lang="ts">
</script>

<template>
  <!-- 移动端采用上下对称内边距与中轴对称对齐；桌面端完整保留原布局 -->
  <section
    class="flex w-full flex-col bg-[#F7F3EB] px-[24px] py-[48px] text-[#141414] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] sm:px-[48px] sm:py-[64px] lg:block lg:min-h-screen lg:min-w-[1440px] lg:px-0 lg:pt-[180px] lg:pb-[140px]"
  >
    <!-- 1. 顶部标题行：移动端整体居中，桌面端恢复右对齐 -->
    <div class="order-1 flex w-full items-baseline justify-center lg:ml-[60px] lg:w-[1024px] lg:justify-end">
      <span
        class="mr-[6px] whitespace-nowrap text-[10px] font-medium text-[#1C1C1C] sm:mr-[8px] sm:text-[12px] lg:text-[13px]"
      >
        <span>(我所期待的)</span>
      </span>
      <h2
        class="text-[6.4vw] font-normal leading-none tracking-[-0.02em] text-[#111111] sm:text-[42px] lg:text-[64px]"
      >
        <span>
          <span>Development</span>
        </span>
      </h2>
    </div>

    <!-- 2. 中间主区域：移动端拆解为纵向序列，桌面端恢复左侧线框 + 右侧插画并排 -->
    <div class="contents lg:mt-[44px] lg:ml-[60px] lg:flex lg:items-start">
      <!-- 天气折线图主线框：移动端排在说明文字下方，桌面端恢复紧随标题下方 -->
      <div
        class="order-3 mt-[22px] flex aspect-[1024/410] w-full items-center justify-center border border-[#8A6D67] p-[14px] sm:mt-[28px] sm:p-[24px] lg:mt-0 lg:aspect-auto lg:h-[410px] lg:w-[1024px] lg:shrink-0 lg:border-2 lg:p-[44px]"
      >
        <!-- 内部折线图占位容器（后续接入真实天气折线图组件时直接替换此 div） -->
        <div class="flex h-full w-full items-center justify-center bg-[#D5D7DA]">
          <span
            class="text-[18px] font-normal tracking-[0.02em] text-[#111111] select-none sm:text-[28px] lg:text-[48px]"
          >
            接口天气折线图
          </span>
        </div>
      </div>

      <!-- 右侧装饰文案与 weather.webp 透明插画：移动端收拢至线框下方沿中轴线居中展示 -->
      <div
        class="order-4 mt-[28px] flex flex-col items-center justify-center select-none sm:mt-[36px] lg:mt-0 lg:flex-1 lg:pr-[60px]"
      >
        <p class="text-[13px] font-medium tracking-[0.02em] text-[#5A3E36] sm:text-[15px] lg:text-[16px]">
          (就喜欢研究点天气) ovo
        </p>
        <img
          src="/images/about/weather.webp"
          alt="weather"
          class="mt-[8px] h-auto w-[124px] object-contain sm:mt-[10px] sm:w-[164px] lg:w-[220px]"
        />
      </div>
    </div>

    <!-- 3. 极简随笔说明：移动端排在线框上方居中展示，桌面端恢复线框下方右对齐 -->
    <p
      class="order-2 mt-[14px] w-full text-center text-[2.8vw] font-regular leading-relaxed text-[#1C1C1C] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] sm:mt-[18px] sm:text-[14px] lg:mt-[22px] lg:ml-[60px] lg:w-[1024px] lg:text-right lg:text-[16px] lg:leading-normal"
    >
      <span>
        <span class="block">正在把当下的每一次尝试，慢慢沉淀为通往未来的底气</span>
      </span>
      <span>
        <span class="block">不急于一时抵达终点，只希望明天的自己，比今天更接近理想中的模样</span>
      </span>
    </p>
  </section>
</template>