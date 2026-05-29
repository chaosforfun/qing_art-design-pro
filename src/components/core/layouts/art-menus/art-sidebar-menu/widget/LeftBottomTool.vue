<template>
  <div class="left-bottom-tool">
    <div class="break-line" :class="showText ? 'mx-1' : ''"></div>

    <!-- 更多菜单 -->
    <ElPopover
      placement="right"
      :width="200"
      :hide-after="0"
      :offset="5"
      trigger="hover"
      :show-arrow="false"
      popper-class="more-menu-popover"
      popper-style="padding: 8px;"
    >
      <template #reference>
        <ArtIconButton class="switch-btn size-10" icon="ri:more-fill" />
      </template>
      <template #default>
        <ul class="more-menu-list">
          <li class="menu-item" @click="handleToolDownload">
            <ArtSvgIcon icon="ri:download-2-line" />
            <span>工具下载</span>
          </li>
          <li class="menu-item" @click="handleUserManual">
            <ArtSvgIcon icon="ri:book-2-line" />
            <span>用户手册</span>
          </li>
          <li class="menu-item" @click="handleFestivalSetting">
            <ArtSvgIcon icon="ri:settings-3-line" />
            <span>界面设置</span>
          </li>
        </ul>
      </template>
    </ElPopover>

    <!-- 切换按钮 -->
    <ArtIconButton
      class="switch-btn size-10"
      icon="ri:arrow-left-right-fill"
      @click="handleToggle"
    />

    <template v-if="showText">
      <!-- 用户头像、菜单 -->
      <ArtUserMenu />
    </template>
  </div>
</template>

<script setup lang="ts">
  import ArtUserMenu from '@/components/core/layouts/art-header-bar/widget/ArtUserMenu.vue'
  import { mittBus } from '@/utils/sys'

  defineProps<{
    showText: boolean
  }>()

  const emit = defineEmits<{
    toggle: []
  }>()

  const handleToggle = () => {
    emit('toggle')
  }

  /**
   * 处理工具下载点击 - 打开百度
   */
  const handleToolDownload = () => {
    window.open('https://www.baidu.com', '_blank')
  }

  /**
   * 处理用户手册点击 - 打开百度
   */
  const handleUserManual = () => {
    window.open('https://www.baidu.com', '_blank')
  }

  /**
   * 处理界面设置点击 - 打开设置面板
   */
  const handleFestivalSetting = () => {
    mittBus.emit('openSetting')
  }
</script>

<style lang="scss" scoped>
  @reference '@styles/core/tailwind.css';

  .left-bottom-tool {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 0;

    .break-line {
      width: 100%;
      height: 1px;
      margin-bottom: 8px;
      background: #e3e8ee;
    }

    .switch-btn {
      margin-bottom: 8px;
      color: var(--first-level-icon-color);
    }
  }

  .more-menu-list {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .menu-item {
    @apply flex items-center p-2 mb-2 select-none rounded-md cursor-pointer last:mb-0;

    span {
      @apply text-sm;
    }

    .art-svg-icon {
      @apply mr-2 text-base;
    }

    &:hover {
      background-color: var(--art-gray-200);
    }
  }
</style>
