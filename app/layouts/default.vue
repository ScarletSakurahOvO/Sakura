<template>
  <div>
    <nav class="navbar">
      <!-- 导航栏容器 -->
      <div class="container">
        <!-- 导航栏 grid 布局容器 -->
        <div class="nav-contain">
          <div class="nav-left">
            <NuxtLink to="/" class="nav-link">
              <span class="num"></span>
              <span class="name">Home</span>
            </NuxtLink>
          </div>

          <div class="nav-middle">
            <NuxtLink to="/projects" class="nav-link">
              <span class="num"></span>
              <span class="name">Projects</span>
            </NuxtLink>
            <NuxtLink to="/about" class="nav-link"> 
              <span class="num"></span>
              <span class="name">About</span>
            </NuxtLink>
            <NuxtLink to="/collection" class="nav-link">
              <span class="num"></span>
              <span class="name">Collection</span>
            </NuxtLink>
            <NuxtLink to="/contact" class="nav-link">
              <span class="num"></span>
              <span class="name">Contact</span>
            </NuxtLink>
          </div>

          <div class="nav-right">
            <span class="name1">Sakura</span>
          </div>
        </div>
      </div>
    </nav>

    <!-- 承载 index.vue 页面的插槽 -->
    <slot />
  </div>
</template>

<style scoped>

.navbar {
  width: 100%;
  background-color: transparent;
}

.container {
  box-sizing: border-box;
  width: 100%;
  padding: 0 40px;
}

/* 1. 与下方方格对齐的 8 列网格容器 */
.nav-contain {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  align-items: center;
  height: 100px;
  counter-reset: nav-item 0;
}

/* 2. 01 所在容器跨占前 2 格，自然撑出到 02 的两格距离 */
.nav-left {
  grid-column: span 2;
  display: flex;
  align-items: center;
}

/* 3. 02 至 05 所在容器占中间 4 格，内部固定 40px 间距 */
.nav-middle {
  grid-column: span 4;
  display: flex;
  align-items: center;
  gap: 40px;
}

/* 4. 右侧占位容器跨占最后 2 格 */
.nav-right {
  grid-column: span 2;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.nav-link {
  counter-increment: nav-item;
  display: inline-flex;
  align-items: baseline;
  text-decoration: none;
  color: #030303;
}

.num {
  font-size: 12px;
  margin-right: 0px;
  font-family: 'Space Mono', monospace;
}

.num::before {
  content: counter(nav-item, decimal-leading-zero) ".";
}

.name {
  font-size: 24px;
  font-family: 'Instrument Serif', serif;
  font-style: italic;
}

.name1 {
  font-size: 24px;
  font-family: 'Instrument Serif', serif;
  font-style: normal;
}

.nav-link,
.nav-right {
  pointer-events: auto;
  color: inherit;
}

</style>