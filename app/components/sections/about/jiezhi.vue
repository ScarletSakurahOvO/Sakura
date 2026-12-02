<!-- app/components/sections/about/jiezhi.vue -->
<template>
  <!-- 纯粹的“切角梯形图（150×700） + 纯白画布”组合浮层组件 -->
  <div
    class="flex w-full items-stretch select-none font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] lg:h-[700px] lg:min-w-0 lg:flex-1"
  >
    <!-- 左侧：切角图片条（移动端裁去左半边保留右半斜切，桌面端严格保持 150×700 尺寸） -->
    <div
      class="relative w-[40px] shrink-0 self-stretch overflow-hidden sm:w-[64px] lg:h-[700px] lg:w-[150px] lg:self-auto"
    >
      <img
        src="/images/about/about6.webp"
        alt="节制"
        class="absolute top-0 right-0 h-full w-auto max-w-none lg:static lg:h-full lg:w-full"
      />
    </div>

    <!-- 右侧：纯白画布（文字内容保持不变） -->
    <div
      class="min-w-0 flex-1 bg-white px-[22px] pt-[44px] pb-[56px] text-[13.5px] font-normal leading-[1.7] tracking-[0.01em] text-[#2C2C2C] sm:px-[44px] sm:pt-[60px] sm:pb-[76px] sm:text-[17px] sm:tracking-[0.02em] lg:h-[700px] lg:pt-[204px] lg:pr-0 lg:pb-0 lg:pl-[180px] xl:pl-[240px] lg:text-[24px] lg:leading-[1.5]"
    >
      <div
        class="space-y-[24px] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] font-light sm:space-y-[34px] lg:space-y-[48px]"
      >
        <p>
          <span class="block">
            <span>很简单的事情我都会尝试去做</span>
          </span>
          <span class="block">
            <span>但事情一旦开始就会变得很复杂</span>
          </span>
        </p>

        <p>
          <span class="block">
            <span>但至少我会去尝试</span>
          </span>
          <span class="block">
            <span>然后将多余的东西去掉</span>
          </span>
          <span class="block">
            <span>可能对我来说内容太多了，放一些回去就好啦，化繁为简</span>
          </span>
        </p>

        <p>
          <span class="block">
            <span>我喜欢把事情做的非常简单</span>
          </span>
          <span class="block">
            <span>清晰有规划地去做</span>
          </span>
        </p>
      </div>
    </div>
  </div>
</template>