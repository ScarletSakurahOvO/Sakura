<!-- app/components/sections/about/Project.vue -->
<script setup lang="ts">
import { currentTrack } from '@/data/music'
</script>

<template>
  <!-- 移动端采用上下对称内边距与中轴对称对齐；桌面端完整保留原右对齐布局 -->
  <section
    class="w-full bg-[#F7F3EB] px-[24px] py-[48px] text-[#141414] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] sm:px-[48px] sm:py-[64px] lg:block lg:min-h-screen lg:min-w-[1440px] lg:px-0 lg:pt-[180px] lg:pb-[140px]"
  >
    <!-- 右边缘与顶部导航栏 right-[60px] 保持对齐；移动端通过 flex-col 调整文字与线框顺序 -->
    <div class="flex w-full flex-col lg:ml-auto lg:mr-[60px] lg:block lg:w-fit">
      <!-- 1. 顶部标题与右侧小字备注：移动端整体居中，桌面端恢复左对齐 -->
      <div class="order-1 flex items-baseline justify-center lg:justify-start">
        <h2
          class="text-[6.4vw] font-normal leading-none tracking-[-0.02em] text-[#111111] sm:text-[42px] lg:text-[64px]"
        >
          <span>
            <span>Web Development</span>
          </span>
        </h2>
        <span
          class="ml-[6px] whitespace-nowrap text-[10px] font-medium text-[#1C1C1C] sm:ml-[8px] sm:text-[12px] lg:text-[13px]"
        >
          <span>(我还在掌握的)</span>
        </span>
      </div>

      <!-- 2. Spotify 听歌状态主卡片：移动端排在说明文字下方，桌面端恢复紧随标题下方 -->
      <div
        class="order-3 mt-[22px] flex w-full items-center border border-[#8A6D67] p-[14px] sm:mt-[28px] sm:p-[24px] lg:mt-[44px] lg:h-[410px] lg:w-[1024px] lg:border-2 lg:p-[44px]"
      >
        <!-- 左侧：错位线框 + 专辑封面（保持 18:322 原始交叠比例） -->
        <div class="relative h-[104px] w-[104px] shrink-0 sm:h-[176px] sm:w-[176px] lg:h-[322px] lg:w-[322px]">
          <!-- 后层细线框（左上露边） -->
          <div
            class="h-[98px] w-[98px] border border-[#8A6D67] sm:h-[166px] sm:w-[166px] lg:h-[304px] lg:w-[304px] lg:border-2"
          ></div>

          <!-- 前层封面容器（向右下交叠偏移） -->
          <div
            class="absolute top-[6px] left-[6px] h-[98px] w-[98px] overflow-hidden bg-[#D5D7DA] sm:top-[10px] sm:left-[10px] sm:h-[166px] sm:w-[166px] lg:top-[18px] lg:left-[18px] lg:h-[304px] lg:w-[304px]"
          >
            <img
              v-if="currentTrack.cover"
              :src="currentTrack.cover"
              :alt="currentTrack.title"
              class="h-full w-full object-cover"
            />
          </div>
        </div>

        <!-- 右侧：与封面等高，上下两端对齐还原设计稿基线 -->
        <div
          class="ml-[16px] flex h-[104px] min-w-0 flex-1 flex-col justify-between sm:ml-[28px] sm:h-[176px] lg:ml-[48px] lg:h-[322px]"
        >
          <!-- 顶部行：歌名/歌手 + 右上角 Spotify 在线指示灯 -->
          <div class="flex items-start justify-between gap-[8px]">
            <div class="min-w-0">
              <h3
                class="truncate text-[14px] font-normal leading-none tracking-[-0.01em] text-[#111111] sm:text-[22px] lg:text-[36px]"
              >
                {{ currentTrack.title }}
              </h3>
              <p
                class="mt-[4px] truncate text-[10px] font-normal leading-none text-[#1C1C1C] sm:mt-[8px] sm:text-[15px] lg:mt-[14px] lg:text-[24px]"
              >
                {{ currentTrack.artist }}
              </p>
            </div>

            <!-- Spotify 状态徽标 -->
            <div
              class="mt-[1px] flex shrink-0 items-center gap-[4px] select-none sm:mt-[2px] sm:gap-[8px] lg:mt-[4px] lg:mr-[8px] lg:gap-[12px]"
            >
              <span class="text-[10px] font-normal text-[#111111] sm:text-[13px] lg:text-[18px]">
                {{ currentTrack.platform }}
              </span>
              <span
                class="h-[6px] w-[6px] rounded-full sm:h-[8px] sm:w-[8px] lg:h-[11px] lg:w-[11px]"
                :class="currentTrack.isOnline ? 'bg-[#38B858]' : 'bg-[#9E9E9E]'"
              ></span>
              <span class="text-[9px] font-normal text-[#1C1C1C] sm:text-[11px] lg:text-[14px]">
                {{ currentTrack.status }}
              </span>
            </div>
          </div>

          <!-- 底部：演职员分割线列表（底边与左侧封面底边平齐） -->
          <div class="w-full max-w-[140px] border-t border-[#4A4442] sm:max-w-[200px] lg:w-[280px] lg:max-w-none">
            <div
              v-for="item in currentTrack.credits"
              :key="item.label"
              class="flex items-center justify-between border-b border-[#4A4442] py-[2.5px] sm:py-[6px] lg:py-[10px]"
            >
              <span class="text-[9px] leading-tight text-[#1C1C1C] sm:text-[12px] lg:text-[15px]">
                {{ item.label }}
              </span>
              <span class="text-[8px] leading-tight text-[#333333] sm:text-[11px] lg:text-[13px]">
                {{ item.value }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. 极简随笔说明：移动端排在线框上方居中展示，桌面端恢复线框下方左对齐 -->
      <p
        class="order-2 mt-[14px] text-center text-[2.8vw] font-regular leading-relaxed text-[#1C1C1C] font-['Google_Sans_Flex','PingFang_SC','Noto_Sans_SC',sans-serif] sm:mt-[18px] sm:text-[14px] lg:mt-[22px] lg:text-left lg:text-[16px] lg:leading-normal"
      >
        <span>
          <span class="block">我喜欢边听音乐边打造出一个干净、简洁的网站</span>
        </span>
        <span>
          <span class="block">保持极简，给页面留出呼吸感，保证让每一个内容按照应有的方式运行</span>
        </span>
      </p>
    </div>
  </section>
</template>