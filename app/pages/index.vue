<template>
  <!-- 页面容器 -->
  <main id="main-content" class="main-content">

    <!-- 方格主容器 -->
    <div class="container">

        <!-- 名字标题主容器 -->
        <div class="hero-texts">
          <!-- 名字标题布局容器 -->
          <h1 class="hero-h1" aria-label="Scarlet Sakura">
            <!-- 单词容器 -->
            <span class="hero-word-mask">
              <span class="hero-word">
                S<em>car</em>l<em>e</em>t
              </span>
            </span>

            <!-- 单词容器 -->
            <span class="hero-word-mask">
              <span class="hero-word">
                S<em>a</em>k<em>ur</em>a
              </span>
            </span>
          </h1>

          <p class="hero-bio">
           常与AI协助的一位独立开发者<br>
           专注于网站的交互以及web应用
          </p>
        </div>

      <!-- 方格grid布局容器 -->
      <div class="hero-boxes">

        <!-- 单个方格(有内容) -->
        <div class="grid-box type-figma" style="--r: 1; --c: 3;">
          <img src="/images/home/figma.webp" alt="figma-logo" class="figmaaa">
        </div>

        <div class="grid-box type-role" style="--r: 1; --c: 8;">
          <span class="ci">
            Website &
            <br>
            INTERACTION
          </span>
        </div>

        <div class="grid-box type-bili" style="--r: 2; --c: 1;">
          <img src="/images/home/bilibili.webp" alt="bili-logo" class="biliaaa">
        </div>

        <div class="grid-box type-gemini" style="--r: 3; --c: 5;">
          <img src="/images/home/gemini.webp" alt="gemini-logo" class="geminiaaa">
        </div>

        <div class="grid-box type-ice" style="--r: 3; --c: 8;">
          <img src="@/icon/ice.svg" alt="ice" class="bing">
        </div>

        <div class="grid-box type-sakura" style="--r: 4; --c: 2;">
          <img src="@/icon/sakura.svg" alt="sak" class="hua">
        </div>

        <!-- 分四个小方格 -->
        <!-- 四角星 -->
        <div class="grid-box type-stars type-1" style="--r: 1; --c: 4;">
          <div class="subgrid-group">

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

          </div>
        </div>

        <!-- 年份数字 -->
        <div class="grid-box type-odometer" style="--r: 1; --c: 7;">
          <div class="number-group">
            <div class="number-box">
              <span>2</span>
            </div>
            <div class="number-box">
              <span>0</span>
            </div>
            <div class="number-box">
              <span>2</span>
            </div>
            <div class="number-box">
              <span>6</span>
            </div>
          </div>
        </div>

        <!-- 四角星 -->
        <div class="grid-box type-stars type-2" style="--r: 2; --c: 8;">
          <div class="subgrid-group">

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

          </div>
        </div>

        <!-- 四角星 -->
        <div class="grid-box type-stars type-3" style="--r: 3; --c: 1;">
          <div class="subgrid-group">

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>
          </div>
        </div>

        <!-- 四角星 -->
        <div class="grid-box type-stars type-4" style="--r: 4; --c: 5;">
          <div class="subgrid-group">

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

            <div class="subgrid-box">
              <img src="@/icon/start.svg" alt="star" width="20" height="20">
            </div>

          </div>
        </div>

        <!-- 单个方块无内容(共21个) -->

        <div class="grid-box"></div>
        <div class="grid-box"></div>
        <div class="grid-box"></div>
        <div class="grid-box"></div>
        <div class="grid-box"></div>

        <div class="grid-box"></div>
        <div class="grid-box"></div>
        <div class="grid-box"></div>
        <div class="grid-box"></div>
        <div class="grid-box"></div>

        <div class="grid-box"></div>
        <div class="grid-box"></div>
        <div class="grid-box"></div>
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
  </main>
</template>

<style scoped>
/* =========================================
   1. 页面容器与脱离文档流的标题层
   ========================================= */
.main-content {
  width: 100%;
  min-height: calc(100vh - 100px);
  background-color: #FDFDFD;
}

.container {
  container-type: inline-size;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  padding: 0 40px;
}

.hero-texts {
  --box-size: 12.5cqw;
  position: relative;
  width: 100%;
  height: 0;
}

.hero-h1 {
  position: absolute;
  top: calc(var(--box-size) * 1.1);
  width: 100%;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 0.12em;
  text-align: left;
  word-break: keep-all;
  overflow-wrap: normal;
  font-family: 'Instrument Serif', serif;
  font-size: var(--box-size);
  font-weight: 200;
  line-height: 1;
  pointer-events: none;
  user-select: none;
  z-index: 2;
}

.hero-word-mask {
  display: flex;
  overflow: visible;
}

.hero-word {
  display: inline-block;
}

.hero-bio {
  position: absolute;
  top: calc(var(--box-size) * 2.1);
  left: calc(var(--box-size) * 5.4);
  margin: 0;
  font-size: 16px;
  line-height: 1.4;
  color: rgb(3, 3, 3);
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
  z-index: 2;
}

/* =========================================
   2. 八列主网格骨架与单层边框系统
   ========================================= */
.hero-boxes {
  --border-opacity: 1;
  --color-border-light: rgba(0, 0, 0, 0.04);
  position: relative;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-auto-flow: dense;
  gap: 0;
  width: 100%;
}

/* 整张网格最外围边线 */
.hero-boxes::after {
  content: "";
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  box-shadow: var(--color-border-light) 0px 0px 0px 1px inset;
  opacity: var(--border-opacity);
  pointer-events: none;
}

/* 基础网格单元（共用底色、单层内阴影与居中对齐） */
.grid-box,
.subgrid-box,
.number-box {
  box-sizing: border-box;
  background-color: rgb(253, 253, 253);
  box-shadow: var(--color-border-light) 0px 0px 0px 1px inset;
  /* 不在统一设置opacity度，保持默认 */
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 全部 32 个顶层主方格（保留 relative 作为内部绝对定位基准） */
.grid-box {
  position: relative;
  aspect-ratio: 1;
  width: 100%;
  height: auto;
  overflow: hidden;
  grid-row: var(--r, auto);
  grid-column: var(--c, auto);
}

/* =========================================
   3. 2×2 四宫格嵌套容器与内部小格
   ========================================= */
/* 四宫格宿主取消外框，外边线由内部 4 个小格拼合，防止多层叠加变黑 */
.type-stars,
.type-odometer {
  box-shadow: none;
}

.subgrid-group,
.number-group {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  overflow: hidden;
}

/* 仅四宫格内部最小设置，用于双线相交 */
.subgrid-box,
.number-box {
  width: 100%;
  height: 100%;
  background-color: rgb(255 255 255);
  opacity: 0.7;
  font-family: 'Space Mono', monospace;
  font-size: 40px;
  color: rgb(3 3 3 / 55%);
}

.subgrid-box img {
  display: block;
  opacity: 0.4;
}

/* =========================================
   4. 单个方格内的图标与竖排文字
   ========================================= */
/* 应用图标（去色并降低透明度以融入灰阶视觉） */
.figmaaa,
.biliaaa,
.geminiaaa {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  filter: grayscale(100%);
  opacity: 0.5;
}

/* 冰元素 SVG */
.bing {
  width: 101px;
  height: 101px;
}

/* 樱花 SVG */
.hua {
  width: 71px;
  height: 71px;
  opacity: 0.5;
}

/* 右上角 (1,8) 竖排翻转文字 */
.ci {
  position: absolute;
  bottom: 16px;
  left: calc(100% - 16px);
  transform: rotate(-90deg);
  transform-origin: bottom left;
  white-space: nowrap;
  font-family: 'Space Mono', monospace;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: rgb(3 3 3);
  opacity: 0.65;
  -webkit-font-smoothing: antialiased;
  pointer-events: none;
  user-select: none;
}
</style>