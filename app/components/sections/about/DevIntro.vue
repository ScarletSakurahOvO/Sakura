<!-- app/components/sections/about/DevIntro.vue -->
<script setup lang="ts">
</script>

<template>
  <!-- 移动端与 AfterHours 保持一致的 min-h-[62dvh] 高度节奏；桌面端完整保留 1440x1363 独立画布 -->
  <section
    class="relative flex min-h-[62dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#F9F5EE] px-[24px] py-[56px] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] select-none sm:px-[48px] sm:py-[72px] lg:block lg:h-[1363px] lg:min-h-0 lg:min-w-[1440px] lg:p-0"
  >
    <!-- 1. 顶部居中引导语：桌面端垂直中心锚定在顶部留白（292px）的正中点 146px 处 -->
    <p
      class="mb-[28px] text-center text-[13px] font-normal tracking-[0.02em] text-[#9E8A74] sm:mb-[36px] sm:text-[16px] lg:absolute lg:top-[146px] lg:left-1/2 lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:whitespace-nowrap lg:text-[19px]"
    >
      I don't really know how to design, but I...
    </p>

    <!-- 2. 中心视觉舞台：移动端将插画与交叠标题封装为同比例缩放组，桌面端解除包裹恢复原定位 -->
    <div class="relative flex items-center justify-center lg:static">
      <!-- 页面正中心竖版插画（保持 507:779 原始比例） -->
      <figure
        class="aspect-[507/779] w-[46vw] max-w-[260px] overflow-hidden bg-[#EAE6DF] sm:w-[38vw] sm:max-w-[340px] lg:absolute lg:top-1/2 lg:left-1/2 lg:aspect-auto lg:h-[779px] lg:w-[507px] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2"
      >
        <img
          src="/images/about/about7.webp"
          alt="About illustration"
          class="h-full w-full object-cover"
        />
      </figure>

      <!-- 3. 双行交叠大字号标题：移动端锚定在插画中心偏下 10.5% 处，桌面端恢复 calc(50%+82px) -->
      <div
        class="pointer-events-none absolute top-[60.5%] left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center whitespace-nowrap lg:top-[calc(50%+82px)]"
      >
        <h2
          class="font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] text-[11.2vw] font-normal leading-[0.95] tracking-[-0.02em] text-[#9E8A74] sm:text-[9.2vw] lg:text-[128px]"
        >
          <span>
            <span>
              <span>Web Development</span>
            </span>

            <span>
              <span class="block">development</span>
            </span>
          </span>
        </h2>
      </div>
    </div>
  </section>
</template>