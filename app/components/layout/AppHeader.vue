<!-- app/components/layout/AppHeader.vue -->
<script setup lang="ts">
import NavToggle from '~/components/layout/NavToggle.vue'
import { siteBrand, languageOptions } from '~/data/common'

defineProps<{
  menuOpen: boolean
}>()

defineEmits<{
  toggleMenu: []
}>()
</script>

<template>
  <header>
    <!-- 全站固定 Logo -->
    <div
      class="fixed left-[24px] top-[28px] z-30 sm:left-[48px] sm:top-[36px] lg:left-[60px] lg:top-[60px]"
    >
      <p
        class="font-['Cormorant_Upright',_serif] text-[14px] leading-none text-black select-none sm:text-[16px] lg:text-[20px]"
      >
        {{ siteBrand.title }}
      </p>
      <div class="mt-[6px] h-[2px] w-[24px] bg-black sm:w-[28px] lg:mt-[8px] lg:w-[33px]"></div>
      <p
        class="mt-[6px] font-['Cormorant_Upright',_serif] text-[12px] leading-none tracking-wide text-[#5E3D3B] uppercase select-none sm:text-[14px] lg:mt-[8px] lg:text-[16px]"
      >
        {{ siteBrand.subtitle }}
      </p>
    </div>

    <!-- 全站中间汉堡菜单按钮 -->
    <NavToggle
      :open="menuOpen"
      class="!top-[28px] !text-[14px] sm:!top-[36px] sm:!text-[16px] lg:!top-[60px] lg:!text-[20px]"
      @toggle="$emit('toggleMenu')"
    />

    <!-- 全站语言切换区域：移除 xl:right-[158px]，保持全断点左右对称 -->
    <nav
      class="fixed right-[24px] top-[28px] z-30 flex items-center gap-x-[3px] font-['Cormorant_Upright',_serif] text-[14px] leading-none text-black uppercase select-none sm:right-[48px] sm:top-[36px] sm:gap-x-[4px] sm:text-[16px] lg:right-[60px] lg:top-[60px] lg:gap-x-[5px] lg:text-[20px]"
    >
      <span
        v-for="(lang, index) in languageOptions"
        :key="lang"
        class="cursor-pointer transition-opacity hover:opacity-60"
      >
        {{ lang }}{{ index < languageOptions.length - 1 ? ' /' : '' }}
      </span>
    </nav>
  </header>
</template>