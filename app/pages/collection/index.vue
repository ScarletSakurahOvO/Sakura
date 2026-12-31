<template>
  <main id="main-content" class="main-content">
    <!-- 网格主容器 -->
    <div class="hero-common-sec">
      <!-- 网格子容器 -->
      <div class="container">
        <!-- 标题容器 -->
        <div class="hero-texts">
          <h1 class="hero-h1">
            <span class="hero-work">
              C<em>o</em>ll<em>e</em>cti<em>on</em>
            </span>
          </h1>
          <p class="hero-subtitle">
            <span>音乐、动效、教程、灵感</span><br>
            <span>以及出于好奇前去探索的片段</span>
          </p>
        </div>
        <!-- 网格结构容器 -->
        <div class="hero-boxes main-grid-8">
          <!-- 24个格子 -->
          <!-- 按照一行八个算 -->
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>

          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>

          <!-- 第二行 -->
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>

          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>

          <!-- 第三行 -->
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>

          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>
          <div class="grid-box"></div>

        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>

/* 页面 */
.main-content {
  /* 防止溢出 */
  box-sizing: border-box;
  width: 100%;
  min-height: 100vh;
  margin-top: -100px;
  padding-top: 100px;
  background-color: rgb(242, 235, 222);
}

/* 网格子容器 */
.container {
  position: relative;
  padding: 0 40px;
  width: 100%;
  box-sizing: border-box;
  --box-size: calc((100vw - 80px) / 8);
}

/* 网格结构容器 */
.hero-boxes {
  display: grid;
  grid-template-columns: repeat(8, var(--box-size));
  gap: 0;
  width: 100%;

}

/* 单个方格：先用标准边框画出正方轮廓 */
.grid-box {
  box-sizing: border-box;
  aspect-ratio: 1 / 1;
  width: 100%;
  background-color: rgb(249, 246, 240);
  box-shadow: rgb(242, 235, 222) 0px 0px 0px 1px inset;
}

/* 标题容器 */
.hero-texts {
  position: absolute;
  top: calc(var(--box-size) * 1.1);
  left: 0;
  z-index: 2;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0 2.5rem;
  pointer-events: none;
  user-select: none;
}

.hero-work {
  font-size: var(--box-size);
  font-family: 'Instrument Serif', serif;
  font-weight: 200;
  line-height: 1;
  color: rgb(144, 33, 29);
}

.hero-subtitle {
  margin: 0;
  /* 限制最大宽度 */
  max-width: 18.75rem;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.4;
  text-align: center;
  opacity: 0.8;
  color: rgb(144, 33, 29);
}
</style>