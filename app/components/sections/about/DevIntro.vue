<script setup lang="ts">
</script>

<template>
  <!-- 全宽独立定位画布：保持 1363px 高度，背景为暖米白 #F9F5EE -->
  <section
    class="relative w-full min-w-[1440px] h-[1363px] bg-[#F9F5EE] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] select-none overflow-hidden"
  >
    <!-- 1. 顶部居中引导语：垂直中心锚定在顶部留白（292px）的正中点 146px 处，确保上下间距严格相等 -->
    <p
      class="absolute top-[146px] left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[19px] font-normal tracking-[0.02em] text-[#9E8A74]"
    >
      I don't really know how to design, but I...
    </p>

    <!-- 2. 页面正中心竖版插画 -->
    <figure
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[507px] h-[779px] overflow-hidden bg-[#EAE6DF]"
    >
      <img
        src="/images/about/about7.webp"
        alt="About illustration"
        class="w-full h-full object-cover"
      />
    </figure>

    <!-- 3. 双行交叠大字号标题：相对画布垂直中心下移 82px，完整避开人物头部 -->
    <div
      class="pointer-events-none absolute top-[calc(50%+82px)] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center whitespace-nowrap"
    >
      <h2
        class="font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] text-[128px] font-normal leading-[0.95] tracking-[-0.02em] text-[#9E8A74]"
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
  </section>
</template>