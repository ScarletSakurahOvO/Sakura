<script setup>
const contactItems = [
  { label: 'Email', value: 'annausa0802@gmail.com' },
  { label: 'Github', value: '@ScarletSakurahOvO' },
  { label: 'Telegram', value: '@AAA' },
  { label: 'BiliBili', value: '@呆椿系' },
  { label: 'Local time', value: '17: 20 UTC+8' },
]

useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,100..900&display=swap'
    }
  ]
})
</script>

<template>
  <section class="relative w-full h-screen bg-[#FFFFFF] overflow-hidden pt-[190px] pl-[60px] pr-[135px]">
    <!-- 主标题 -->
    <h1 class="relative z-10 text-[112px] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] leading-none font-regular tracking-[0.02em] text-[#906E6C] mb-[48px]">
      <span>
        <span>CONTACT</span>
      </span>
    </h1>

    <!-- 主体双栏区域 -->
    <div class="relative z-10 flex items-stretch justify-between gap-[80px]">
      <!-- 左侧静态表单 -->
      <form class="flex-1 " @submit.prevent>
        <!-- 第一行：Your name 与 From -->
        <div class="grid grid-cols-2 gap-[24px] mb-[26px]">
          <div>
            <label class="block text-[12px] leading-[1.4] text-[#8C6D6B] mb-[6px] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] font-regular">
              Your name
            </label>
            <input
              type="text"
              class="w-[550px] h-[28px] bg-transparent border-b border-[#CFC3BC] text-[14px] text-[#5C4544] outline-none"
            />
          </div>

          <div>
            <label class="block text-[12px] leading-[1.4] text-[#8C6D6B] mb-[6px] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] font-regular">
              From
            </label>
            <input
              type="text"
              class="w-[550px] h-[28px] bg-transparent border-b border-[#CFC3BC] text-[14px] text-[#5C4544] outline-none"
            />
          </div>
        </div>

        <!-- 第二行：Email -->
        <div class="mb-[26px]">
          <label class="block text-[12px] leading-[1.4] text-[#8C6D6B] mb-[6px] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] font-regular">
            Email
          </label>
          <input
            type="email"
            class="w-[1124px] h-[28px] bg-transparent border-b border-[#CFC3BC] text-[14px] text-[#5C4544] outline-none"
          />
        </div>

        <!-- 第三行：留言内容 -->
        <div class="mb-[36px]">
          <label class="block text-[12px] leading-[1.4] text-[#8C6D6B] mb-[6px] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] font-regular">
            Is there anything you'd like to talk about
          </label>
          <input
            type="text"
            class="w-[1124px] h-[52px] bg-transparent border-b border-[#CFC3BC] text-[14px] text-[#5C4544] outline-none"
          />
        </div>

        <!-- 提交按钮 -->
        <button
          type="button"
          class="w-[1124px] h-[58px] bg-[#906E6C] px-[24px] flex items-center justify-between text-[#FFFFFF]"
        >
          <span class="text-[18px] font-normal font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif]">Send</span>
          <svg
            class="w-[12px] h-[14px] fill-[#FFFFFF]"
            viewBox="0 0 12 14"
            aria-hidden="true"
          >
            <polygon points="0,0 12,7 0,14" />
          </svg>
        </button>

        <!-- 底部隐私提示 -->
        <p class="mt-[10px] text-[12px] leading-[1.4] text-[#9E8280] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] font-regular">
          Your personal confidence is used only for replies.
        </p>
      </form>

      <!-- 右侧联系信息卡片（单独上移 43.15px 与左侧底部对齐） -->
      <aside class="-mt-[43.15px] w-[402.83px] h-[392.32px] shrink-0 bg-[#F5F2F0] px-[32px] py-[32px] flex flex-col justify-between">
        <ul class="space-y-[26px]">
          <li
            v-for="item in contactItems"
            :key="item.label"
            class="flex items-center justify-between pb-[10px] border-b border-[#DFD7D5]"
          >
            <span class="text-[13px] leading-[1.4] text-[#8C6D6B]">
              {{ item.label }}
            </span>
            <span class="text-[13px] leading-[1.4] text-[#8C6D6B]">
              {{ item.value }}
            </span>
          </li>
        </ul>

        <p class="text-[11px] leading-[1.4] text-[#9E8280]">
          工作日内我会在22:00前回复你
        </p>
      </aside>
    </div>

    <!-- 底部背景装饰大字（绝对定位贴底，不撑开页面高度） -->
    <div
      class="absolute bottom-[20px] left-[65px] z-0 pointer-events-none select-none text-[128px] leading-[0.85] font-normal tracking-[0.02em] text-[#F3F0EE] whitespace-nowrap"
      aria-hidden="true"
    >
      SCARLER SAKURA
    </div>
  </section>
</template>