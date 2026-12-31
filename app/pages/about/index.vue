<template>
  <main id="main-content" class="main-content">

    <section>
      <!-- 格子主容器 -->
      <div class="container">
        <!-- 格子子容器 -->
        <div class="hero-about-contain">
          <h1 class="hero-texts">
            <!-- 第一块标题容器 -->
            <div class="text-group text-group-1">
              <span class="text-font-1 text-1">Independent</span>
              <span class="text-font-2 text-2">
                  assistance
                  <span class="and">&</span>
              </span>
              <span class="text-font-2 text-3">developer</span>
            </div>

            <!-- 第二块标题容器 -->
            <div class="text-group text-group-2">
              <span class="text-font-1 text-1 is-split">explore</span>
              <span class="text-font-1 text-2 is-split">in</span>
            </div>

            <!-- 第三块标题容器 -->
            <div class="text-group text-group-3">
              <span class="text-font-2 text-1 is-split">websites</span>
              <span class="text-font-2 text-2 is-split">
                <span class="and">&</span>
                webInteraction
              </span>
            </div>
          </h1>

          <!-- 图片主容器 -->
          <div class="hero-images">
            <!-- 图片子容器 -->
            <div class="image-group image-group-1">
              <img src="/images/about/chai.webp" alt="touxiang">
            </div>
            <div class="image-group image-group-2">
              <img src="/images/about/cat.webp" alt="cat">
            </div>
          </div>
          <!-- 格子结构容器 -->
          <div class="about-hero-boxes"></div>
        </div>
      </div>
    </section>

  </main>
</template>

<style scoped>

/* 页面 */
.main-content {
  width: 100%;
  min-height: calc(100vh - 100px);
  background-color: #FFFFFF;
}

/* 格子主容器 : 补齐容器查询基准*/
.container {
  container-type: inline-size;
  padding-left: 40px;
  padding-right: 40px;
}

/* 格子子容器：确立定位基准 */
.hero-about-contain {
  position: relative;
  width: 100%;
}

/* 128个格子 */
.about-hero-boxes {
  display: grid;
  /* 控制行 */
  grid-template-columns: repeat(16, 1fr);
  /* 控制列 */
  grid-template-rows: repeat(8, 1fr);
  width: 100%;
  aspect-ratio: 2 / 1;
  /* 决定了单个格子长什么样 */
  background-image:
    linear-gradient(to left, rgba(0, 0, 0, 0.07) 1px, transparent 1px),
    linear-gradient(to top, rgba(0, 0, 0, 0.07) 1px, transparent 1px);
  /* 决定单个格子大小 */
  background-size: calc(100% / 16) calc(100% / 8);
  border-left: 1px solid rgba(0, 0, 0, 0.07);
  border-top: 1px solid rgba(0, 0, 0, 0.07);
}

/* 图片主容器 */
/* 创建定位以及层级 */
.hero-images {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(16, 1fr);
  grid-template-rows: repeat(8, 1fr);
  gap: 0;
  z-index: 1;
}

/* 图片公共裁剪规则 */
.image-group img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 头像 */
.image-group-1 {
  grid-area: 1 / 14 / 4 / 17;
  overflow: hidden;
}

/* 小猫 */
.image-group-2 {
  grid-area: 6 / 1 / -1 / 6;
  overflow: hidden;
}

/*标题主容器(h1) */
.hero-texts {
  --about-box: 6.25cqw;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(16, 1fr);
  grid-template-rows: repeat(8, 1fr);
  gap: 0;
  font-size: var(--about-box);
  z-index: 2;
}

/* 无衬线通用字体样式 */
.text-font-1 {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 300;
  line-height: 1;
  /* 字体间距 */
  letter-spacing: -0.09em;
  margin-top: -0.05em;
  padding-bottom: 0.05em;
}

/* 细衬线通用字体样式 */
.text-font-2 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 200;
  line-height: 1;
  /* 字体间距 */
  letter-spacing: -0.06em;
}

/* 消除同行文字与 & 符号盒之间的代码换行空白 */
.text-font-2.text-2 {
  display: inline-flex;
  align-items: center;
}

/* 单独居中的 & 符号方盒 */
.and {
  display: inline-flex;
  /* 定义交叉轴的对齐方式 */
  align-items: center;
  /* 定义主轴上的对齐方式 */
  justify-content: center;
  /* 保持在一个方格内 */
  width: var(--about-box);
  height: var(--about-box);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 300;
  line-height: 0.1;
}

/* 第一块标题位置 */
.text-group-1 {
  align-items: flex-end;
  grid-area: 2 / 2 / 5 / 8;
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* 第一行无衬线体与左侧对齐推开 */
.text-group-1 .text-font-1 {
  margin-right: auto;
}

/* 第三行右边界向内缩进（按单格基准等比缩放） */
.text-group-1 .text-3 {
  margin-right: 0.25em;
}

/* 第二块标题容器 */
.text-group-2 {
  align-items: flex-end;
  display: flex;
  flex-direction: column;
  gap: 0;
  grid-area: 4 / 11 / 6 / 16;
}

/* 第三块标题容器 */
.text-group-3 {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: 0;
  grid-area: 6 / 9 / 8 / 16;
}

/* 第三块第一行基线微调 */
.text-group-3 .text-font-2.text-1 {
  margin-bottom: -0.08em;
  padding-bottom: 0.08em;
}

</style>