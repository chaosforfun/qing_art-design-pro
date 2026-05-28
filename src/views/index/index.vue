<!-- 布局容器 -->
<template>
  <div class="app-layout">
    <aside id="app-sidebar">
      <ArtSidebarMenu />
    </aside>

    <main id="app-main">
      <div id="app-header">
        <ArtHeaderBar />
      </div>
      <div id="app-content" class="h-0">
        <ArtPageContent />
      </div>
      <div class="bg-white text-center text-[#999999] leading-9">
        {{ year }}@技术支持：石家庄轻简科技有限公司
      </div>
    </main>

    <div id="app-global">
      <ArtGlobalComponent />
    </div>
  </div>
</template>

<script setup lang="ts">
  defineOptions({ name: 'AppLayout' })
  let year = computed(() => new Date().getFullYear())
</script>

<style lang="scss" scoped>
  @use './style';
</style>
