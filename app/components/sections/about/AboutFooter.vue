<!-- app/components/sections/about/AboutFooter.vue -->
<template>
  <section
    class="relative z-10 w-full bg-[#FFFFFF] px-[24px] pt-[72px] pb-[32px] text-[#906E6C] select-none font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] sm:px-[48px] sm:pt-[120px] sm:pb-[40px] lg:px-[84px] lg:pt-[360px] lg:pb-[48px]"
  >
    <!-- 1. 左侧邀约文案与按钮区 -->
    <div>
      <h2 class="text-[22px] font-normal leading-[1.3] tracking-[0.02em] sm:text-[30px] lg:text-[38px]">
        你有什么好事情要一起分享的吗
      </h2>

      <p
        class="mt-[16px] text-[13px] font-normal leading-[1.6] tracking-[0.02em] text-[#906E6C] sm:mt-[24px] sm:text-[16px] sm:leading-[1.45] lg:mt-[30px] lg:text-[20px] lg:leading-[1.35]"
      >
        <span class="lg:block">
          <span>今天偶遇的晚霞、一本好看的书，或是生活中微小的快乐。只要你愿意</span>
        </span>
        <span class="lg:block">
          <span>我都很乐意接受你的分享</span>
        </span>
      </p>

      <a
        href="mailto:annausa0802@gmail.com"
        class="mt-[24px] inline-flex items-center justify-center bg-[#F5EBDF] px-[26px] py-[11px] text-[14px] font-normal tracking-[0.02em] text-[#906E6C] transition-colors hover:bg-[#EDE2D4] sm:mt-[30px] sm:px-[32px] sm:py-[14px] sm:text-[17px] lg:mt-[36px] lg:px-[38px] lg:py-[16px] lg:text-[19px]"
      >
        contact me
      </a>
    </div>

    <!-- 2. 双横线夹持的超大 SAKURA 标识 -->
    <div class="mt-[28px] sm:mt-[34px] lg:mt-[40px]">
      <!-- 上方横线 -->
      <div class="h-[1px] w-full bg-[#8A6D67] lg:h-[2px]"></div>

      <!-- 字母容器（桌面端字母间距 62px，移动端按视口比例等比缩放并保留底部裁剪效果） -->
      <div class="overflow-hidden pt-[12px] sm:pt-[22px] lg:pt-[36px]">
        <div
          class="flex translate-y-[1.5px] items-end justify-center gap-[3.8vw] text-[16.2vw] font-normal leading-[0.75] text-[#8A6D67] font-['Montserrat',sans-serif] sm:translate-y-[2.5px] sm:gap-[4vw] sm:text-[16vw] lg:translate-y-[4px] lg:gap-[62px] lg:text-[250px]"
        >
          <span>S</span>
          <span class="inline-block -rotate-180 translate-y-[1.5px] sm:translate-y-[2.5px] lg:translate-y-[4px]">V</span>
          <span>K</span>
          <span>U</span>
          <span>R</span>
          <span class="inline-block -rotate-180 translate-y-[1.5px] sm:translate-y-[2.5px] lg:translate-y-[4px]">V</span>
        </div>
      </div>

      <!-- 下方横线 -->
      <div class="h-[1px] w-full bg-[#8A6D67] lg:h-[2px]"></div>
    </div>

    <!-- 3. 底部三栏联系方式 -->
    <div
      class="mt-[14px] flex items-center justify-between text-[11px] font-normal tracking-[0.02em] text-[#906E6C] font-['Montserrat',sans-serif] sm:mt-[16px] sm:text-[14px] lg:mt-[18px] lg:text-[16px]"
    >
      <a href="mailto:annausa0802@gmail.com" class="transition-opacity hover:opacity-70">
        contact me
      </a>
      <a href="mailto:annausa0802@gmail.com" class="transition-opacity hover:opacity-70">
        annausa0802@gmail.com
      </a>
      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        class="transition-opacity hover:opacity-70"
      >
        GitHub
      </a>
    </div>
  </section>
</template>