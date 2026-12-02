<!-- app/components/sections/about/TechList.vue -->
<template>
  <section
    class="flex min-h-[72dvh] w-full flex-col justify-center overflow-hidden bg-[#B4A7A7] px-[24px] py-[72px] text-[#EAE5E5] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] select-none sm:px-[48px] sm:py-[96px] lg:block lg:h-screen lg:min-h-0 lg:p-0"
  >
    <!-- 移动端按纵向流重排；桌面端通过 pt-[44vh] 让第一行落在视口正中央 -->
    <div
      class="flex w-full flex-col lg:w-full lg:flex-row lg:items-start lg:justify-between lg:px-[60px] lg:pt-[44vh]"
    >
      <!-- 第一列：移动端呈现静态阶梯排放，桌面端恢复居中列表与左侧三角形指示器 -->
      <div class="relative order-3 mt-[52px] w-full sm:mt-[68px] lg:order-1 lg:mt-0 lg:ml-[120px] lg:w-auto">
        <span class="absolute top-[0px] right-full mr-[28px] hidden items-center text-white lg:flex">
          <Triangle class="h-[70px] w-[70px]" />
        </span>

        <ul
          class="flex w-full flex-col gap-y-[28px] text-[24px] font-medium leading-none tracking-[0.02em] sm:gap-y-[36px] sm:text-[36px] lg:w-auto lg:items-center lg:gap-y-[32px] lg:text-[64px]"
        >
          <li class="self-start text-white lg:self-auto">
            <span>网格与界面</span>
          </li>
          <li class="self-center text-white lg:self-auto lg:text-[#EAE5E5]/55">
            <span>排版</span>
          </li>
          <li class="self-end text-white lg:self-auto lg:text-[#EAE5E5]/55">
            <span>数据联动</span>
          </li>
          <li class="self-start text-white lg:self-auto lg:text-[#EAE5E5]/55">
            <span>NUXT框架</span>
          </li>
        </ul>
      </div>

      <!-- 第二列：移动端居中排布在标签下方，桌面端与“网格与界面”字头齐平 -->
      <p
        class="order-2 mt-[18px] text-center text-[13px] font-normal leading-[1.6] text-white/90 sm:mt-[22px] sm:text-[15px] lg:order-2 lg:-mt-[4px] lg:text-left lg:text-[16px] lg:leading-normal lg:text-white/95"
      >
        <span class="block">我常用的设计和开发方式</span>
        <span class="block">将我脑海中的想法展示在网页中</span>
      </p>

      <!-- 第三列：移动端置顶作为带圆点的模块标签，桌面端恢复右侧对齐 -->
      <span
        class="order-1 flex items-center justify-center gap-[8px] text-[13px] font-normal leading-none tracking-[0.02em] text-white/95 sm:text-[14px] lg:order-3 lg:mt-[1px] lg:block lg:text-[16px] lg:text-white/90"
      >
        <span class="h-[5px] w-[5px] rounded-full bg-white lg:hidden" aria-hidden="true"></span>
        <span>My Thoughts</span>
      </span>
    </div>
  </section>
</template>