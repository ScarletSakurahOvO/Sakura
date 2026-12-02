<!-- app/pages/about/index.vue -->
<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  const fontId = 'google-fonts-about'
  if (!document.getElementById(fontId)) {
    const link = document.createElement('link')
    link.id = fontId
    link.rel = 'stylesheet'
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Cormorant+Upright:wght@300;400;500;600;700&family=Google+Sans+Flex:wght@100..900&family=Montserrat:wght@100..900&display=swap'
    document.head.appendChild(link)
  }
})
</script>

<template>
  <main class="w-full overflow-x-hidden bg-[#F9F5EE] text-[#181818] selection:bg-[#181818] selection:text-[#F9F5EE]">
    <section
      class="flex min-h-dvh w-full flex-col justify-center px-[24px] py-[72px] sm:px-[48px] lg:min-h-screen lg:px-12 lg:pt-20 lg:pb-16"
    >
      <div class="mx-auto w-full max-w-[1440px]">
        <!-- 主标题：保持横跨画幅的大字号体量，防止撑破视口 -->
        <p
          class="whitespace-nowrap text-center font-['Google_Sans_Flex',sans-serif] text-[12.2vw] font-light leading-none tracking-[-0.02em] text-[#141414] xl:text-[200px]"
        >
          <span class="font-['Cormorant_Upright',serif] -mr-[0.02em] text-[1.08em] font-medium">S</span>carlet
          <span class="font-['Cormorant_Upright',serif] -mr-[0.02em] text-[1.08em] font-medium">S</span>akura
        </p>

        <!-- 个人简介：拉大与主标题的纵向间距，桌面端维持原间距 -->
        <div
          class="mt-[40px] ml-[26%] flex flex-col gap-[18px] font-['Cormorant_Upright','PingFang_SC','Noto_Sans_SC',serif] text-[14px] font-medium leading-[1.4] tracking-[0.02em] text-[#1C1C1C] sm:mt-[48px] sm:ml-[38%] sm:gap-6 sm:text-[17px] lg:mt-4 lg:ml-[54%] lg:text-[20px] lg:leading-[1.35]"
        >
          <!-- 第一段：行与行之间无间距 -->
          <p class="flex flex-col gap-0">
            <span>
              只是一个
              <span class="mx-1 tracking-wider">AI</span>
              架构师
            </span>
            <span>还在一间普普通通的学校中学习</span>
          </p>

          <!-- 第二段：行与行之间无间距，倾斜词使用 light 字重 -->
          <p class="flex flex-col gap-0">
            <span>
              喜欢捣鼓奇奇怪怪的
              <span class="pr-0.5 font-light italic text-[#8C8881]">代码</span>
              ，奇妙的
            </span>
            <span>
              <span class="pr-0.5 font-light italic text-[#8C8881]">交互效果</span>
              和
              <span class="pr-0.5 font-light italic text-[#8C8881]">动画</span>
              ，也会借鉴学习别人
            </span>
            <span>
              优秀的
              <span class="font-light italic text-[#8C8881]">设计</span>
            </span>
          </p>
        </div>
      </div>
    </section>

    <!-- Nuxt 自动导入 components/sections/about/AfterHours.vue -->
    <AfterHours />
    <DevIntro />
    <Project />
    <Weather />
    <TechList />
    <Origin />
    <AboutFooter />
  </main>
</template>