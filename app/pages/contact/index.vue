<!-- app/pages/contact/index.vue -->
<script setup lang="ts">
interface ContactItem {
  label: string
  value: string
  href?: string
}

const contactItems: ContactItem[] = [
  { label: 'Email', value: 'annausa0802@gmail.com', href: 'mailto:annausa0802@gmail.com' },
  { label: 'Github', value: '@ScarletSakurahOvO', href: 'https://github.com/ScarletSakurahOvO' },
  { label: 'Telegram', value: '@AAA' },
  { label: 'BiliBili', value: '@呆椿系' },
  { label: 'Local time', value: '17: 20 UTC+8' }
]

const formData = reactive({
  name: '',
  from: '',
  email: '',
  message: ''
})

const handleSubmit = () => {
  // 预留表单提交逻辑
}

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
  <main
    class="relative min-h-dvh w-full bg-[#FFFFFF] px-[24px] pt-[104px] pb-[64px] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] sm:px-[48px] sm:pt-[124px] sm:pb-[88px] lg:h-screen lg:overflow-hidden lg:px-[60px] lg:pt-[190px] lg:pb-0"
  >
    <!-- 主标题 -->
    <h1
      class="relative z-10 mb-[32px] text-[48px] leading-none tracking-[0.02em] text-[#906E6C] sm:mb-[40px] sm:text-[72px] lg:mb-[48px] lg:text-[112px]"
    >
      CONTACT
    </h1>

    <!-- 主体区域：移动端纵向堆叠，桌面端恢复左右双栏 -->
    <div
      class="relative z-10 flex flex-col gap-[48px] sm:gap-[56px] lg:flex-row lg:items-stretch lg:justify-between lg:gap-[80px]"
    >
      <!-- 表单区：移动端所有输入框单列独占一行 -->
      <form class="min-w-0 flex-1" @submit.prevent="handleSubmit">
        <!-- 第一组：Your name 与 From -->
        <div class="mb-[26px] grid grid-cols-1 gap-y-[26px] lg:grid-cols-2 lg:gap-x-[24px] lg:gap-y-0">
          <div>
            <label
              for="contact-name"
              class="mb-[6px] block text-[12px] leading-[1.4] text-[#8C6D6B]"
            >
              Your name
            </label>
            <input
              id="contact-name"
              v-model="formData.name"
              type="text"
              autocomplete="name"
              class="h-[32px] w-full border-b border-[#CFC3BC] bg-transparent text-[14px] text-[#5C4544] outline-none transition-colors focus:border-[#906E6C] lg:h-[28px]"
            />
          </div>

          <div>
            <label
              for="contact-from"
              class="mb-[6px] block text-[12px] leading-[1.4] text-[#8C6D6B]"
            >
              From
            </label>
            <input
              id="contact-from"
              v-model="formData.from"
              type="text"
              class="h-[32px] w-full border-b border-[#CFC3BC] bg-transparent text-[14px] text-[#5C4544] outline-none transition-colors focus:border-[#906E6C] lg:h-[28px]"
            />
          </div>
        </div>

        <!-- 第二组：Email -->
        <div class="mb-[26px]">
          <label
            for="contact-email"
            class="mb-[6px] block text-[12px] leading-[1.4] text-[#8C6D6B]"
          >
            Email
          </label>
          <input
            id="contact-email"
            v-model="formData.email"
            type="email"
            autocomplete="email"
            class="h-[32px] w-full border-b border-[#CFC3BC] bg-transparent text-[14px] text-[#5C4544] outline-none transition-colors focus:border-[#906E6C] lg:h-[28px]"
          />
        </div>

        <!-- 第三组：留言内容 -->
        <div class="mb-[36px]">
          <label
            for="contact-message"
            class="mb-[6px] block text-[12px] leading-[1.4] text-[#8C6D6B]"
          >
            Is there anything you'd like to talk about
          </label>
          <textarea
            id="contact-message"
            v-model="formData.message"
            rows="2"
            class="h-[52px] w-full resize-none border-b border-[#CFC3BC] bg-transparent text-[14px] leading-relaxed text-[#5C4544] outline-none transition-colors focus:border-[#906E6C]"
          ></textarea>
        </div>

        <!-- 提交按钮 -->
        <button
          type="submit"
          class="flex h-[54px] w-full cursor-pointer items-center justify-between bg-[#906E6C] px-[24px] text-[#FFFFFF] transition-opacity hover:opacity-90 lg:h-[58px]"
        >
          <span class="text-[16px] lg:text-[18px]">Send</span>
          <svg
            class="h-[14px] w-[12px] fill-[#FFFFFF]"
            viewBox="0 0 12 14"
            aria-hidden="true"
          >
            <polygon points="0,0 12,7 0,14" />
          </svg>
        </button>

        <!-- 底部隐私提示 -->
        <p class="mt-[10px] text-[12px] leading-[1.4] text-[#9E8280]">
          Your personal confidence is used only for replies.
        </p>
      </form>

      <!-- 联系信息卡片：移动端全宽纵向衔接，桌面端恢复右侧悬浮偏移 -->
      <aside
        class="flex w-full flex-col justify-between gap-y-[32px] bg-[#F5F2F0] p-[24px] sm:p-[32px] lg:-mt-[43.15px] lg:h-[392.32px] lg:w-[402.83px] lg:shrink-0 lg:gap-y-0 lg:p-[32px]"
      >
        <ul class="space-y-[20px] sm:space-y-[26px]">
          <li
            v-for="item in contactItems"
            :key="item.label"
            class="flex items-center justify-between border-b border-[#DFD7D5] pb-[10px]"
          >
            <span class="text-[13px] leading-[1.4] text-[#8C6D6B]">
              {{ item.label }}
            </span>
            <a
              v-if="item.href"
              :href="item.href"
              :target="item.href.startsWith('http') ? '_blank' : undefined"
              :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
              class="text-[13px] leading-[1.4] text-[#8C6D6B] transition-opacity hover:opacity-70"
            >
              {{ item.value }}
            </a>
            <span
              v-else
              class="text-[13px] leading-[1.4] text-[#8C6D6B]"
            >
              {{ item.value }}
            </span>
          </li>
        </ul>

        <p class="text-[11px] leading-[1.4] text-[#9E8280]">
          工作日内我会在22:00前回复你
        </p>
      </aside>
    </div>

    <!-- 底部背景装饰大字：移动端隐藏，仅保留桌面端供后续循环轮播使用 -->
    <div
      class="pointer-events-none absolute bottom-[20px] left-[65px] z-0 hidden select-none whitespace-nowrap text-[128px] leading-[0.85] tracking-[0.02em] text-[#F3F0EE] lg:block"
      aria-hidden="true"
    >
      SCARLER SAKURA
    </div>
  </main>
</template>