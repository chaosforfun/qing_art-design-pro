<template>
  <div class="left-bottom-tool">
    <div class="break-line" :class="showText ? 'mx-1' : ''"></div>

    <!-- 更多菜单 -->
    <ElMenu
      class="more-menu"
      :popper-class="moreMenuPopperClass"
      :collapse="true"
      :show-timeout="50"
      :hide-timeout="50"
    >
      <ElSubMenu index="more" popper-class="more-menu-popper">
        <template #title>
          <div class="menu-icon flex-cc">
            <ArtSvgIcon icon="ri:more-fill" />
          </div>
        </template>
        <ElMenuItem index="tool-download" @click="handleToolDownload">
          <div class="menu-icon flex-cc">
            <ArtSvgIcon icon="ri:download-line" />
          </div>
          <span class="menu-name">工具下载</span>
        </ElMenuItem>
        <ElMenuItem index="user-manual" @click="handleUserManual">
          <div class="menu-icon flex-cc">
            <ArtSvgIcon icon="ri:book-line" />
          </div>
          <span class="menu-name">用户手册</span>
        </ElMenuItem>
        <ElMenuItem index="interface-setting" @click="handleFestivalSetting">
          <div class="menu-icon flex-cc">
            <ArtSvgIcon icon="ri:settings-line" />
          </div>
          <span class="menu-name">界面设置</span>
        </ElMenuItem>
      </ElSubMenu>
    </ElMenu>

    <!-- 切换按钮 -->
    <ArtIconButton
      class="switch-btn size-10"
      icon="ri:arrow-left-right-fill"
      @click="handleToggle"
    />

    <template v-if="showFastButton">
      <!-- 用户头像、菜单 -->
      <ArtUserMenu isLeft />
    </template>
  </div>
</template>

<script setup lang="ts">
  import ArtUserMenu from '@/components/core/layouts/art-header-bar/widget/ArtUserMenu.vue'
  import { mittBus } from '@/utils/sys'
  import { useSettingStore } from '@/store/modules/setting'
  import { storeToRefs } from 'pinia'
  const settingStore = useSettingStore()

  defineProps<{
    showText: boolean
  }>()

  const emit = defineEmits<{
    toggle: []
  }>()

  const handleToggle = () => {
    emit('toggle')
  }

  const { fastButtonPosition } = storeToRefs(settingStore)
  const showFastButton = computed(() => fastButtonPosition.value === 'bottom-left')

  const moreMenuPopperClass = computed(() => 'more-menu-popper')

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

    :deep(.more-menu) {
      background: transparent;
      border: none;

      --el-menu-text-color: var(--menu-text-color);

      .el-sub-menu.is-active,
      .el-sub-menu.is-active .el-sub-menu__title {
        background: unset;
      }

      .el-sub-menu__title {
        justify-content: center;

        .menu-icon {
          margin-right: 0;
        }
      }
    }
  }
</style>
