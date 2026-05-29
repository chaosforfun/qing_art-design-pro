<template>
  <div>
    <!-- 快捷按钮设置 -->
    <SectionTitle :title="$t('setting.display.fastButton.title')" class="mt-10" />
    <div class="flex items-center justify-center mb-4">
      <el-radio-group
        v-model="fastButtonPosition"
        :disabled="isFastButtonDisabled"
        @change="handleFastButtonPositionChange"
      >
        <el-radio :value="FastButtonPositionEnum.BOTTOM_LEFT">
          {{ $t('setting.display.fastButton.bottomLeft') }}
        </el-radio>
        <el-radio :value="FastButtonPositionEnum.TOP_RIGHT">
          {{ $t('setting.display.fastButton.topRight') }}
        </el-radio>
      </el-radio-group>
    </div>
    <div v-if="isFastButtonDisabled" class="text-center text-sm text-gray-500 mb-4">
      {{ $t('setting.display.fastButton.onlyAvailable') }}
    </div>

    <!-- 字体大小设置 -->
    <SectionTitle :title="$t('setting.display.fontSize.title')" class="mt-10" />
    <div class="px-4">
      <el-slider
        v-model="fontSize"
        :show-tooltip="false"
        :show-stops="false"
        :min="0"
        :max="2"
        :marks="{
          0: $t('setting.display.fontSize.default'),
          1: $t('setting.display.fontSize.large'),
          2: $t('setting.display.fontSize.extraLarge')
        }"
        :step="1"
        @change="handleFontSizeChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useSettingStore } from '@/store/modules/setting'
  import { storeToRefs } from 'pinia'
  import { MenuTypeEnum, FastButtonPositionEnum, FontSizeEnum } from '@/enums/appEnum'
  import SectionTitle from './SectionTitle.vue'

  const settingStore = useSettingStore()
  const { fastButtonPosition, fontSize, menuType } = storeToRefs(settingStore)

  /**
   * 判断快捷按钮设置是否禁用
   * 在 TOP (水平) 和 TOP_LEFT (水平混合) 布局时禁用
   * 在 LEFT (垂直) 和 DUAL_MENU (双列) 布局时可用
   */
  const isFastButtonDisabled = computed(() => {
    return menuType.value === MenuTypeEnum.TOP || menuType.value === MenuTypeEnum.TOP_LEFT
  })

  const handleFastButtonPositionChange = (value: string | number | boolean | undefined) => {
    settingStore.setFastButtonPosition(value as FastButtonPositionEnum)
  }

  const handleFontSizeChange = (value: number | number[]) => {
    if (typeof value === 'number') {
      settingStore.setFontSize(value as FontSizeEnum)
    }
  }
</script>

<style scoped lang="scss">
  .flex {
    display: flex;
  }

  .items-center {
    align-items: center;
  }

  .justify-between {
    justify-content: space-between;
  }

  .gap-8 {
    gap: 2rem;
  }

  .mb-4 {
    margin-bottom: 1rem;
  }

  .px-4 {
    padding-right: 1rem;
    padding-left: 1rem;
  }
</style>
