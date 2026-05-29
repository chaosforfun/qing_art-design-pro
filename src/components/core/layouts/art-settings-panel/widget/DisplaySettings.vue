<template>
  <div>
    <!-- 快捷按钮设置 -->
    <SectionTitle :title="$t('setting.display.fastButton.title')" class="mt-10" />
    <div class="flex items-center justify-center mb-4">
      <el-radio-group v-model="fastButtonPosition" @change="handleFastButtonPositionChange">
        <el-radio value="top-right">
          {{ $t('setting.display.fastButton.topRight') }}
        </el-radio>
        <el-radio value="bottom-left">
          {{ $t('setting.display.fastButton.bottomLeft') }}
        </el-radio>
      </el-radio-group>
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
  import { useSettingStore } from '@/store/modules/setting'
  import { storeToRefs } from 'pinia'
  import SectionTitle from './SectionTitle.vue'

  const settingStore = useSettingStore()
  const { fastButtonPosition, fontSize } = storeToRefs(settingStore)

  const handleFastButtonPositionChange = (value: string | number | boolean | undefined) => {
    if (typeof value === 'string') {
      settingStore.setFastButtonPosition(value)
    }
  }

  const handleFontSizeChange = (value: number | number[]) => {
    if (typeof value === 'number') {
      settingStore.setFontSize(value)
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
