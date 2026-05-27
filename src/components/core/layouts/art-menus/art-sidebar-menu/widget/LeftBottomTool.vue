<template>
  <div class="left-bottom-tool">
    <div class="break-line" :class="showText ? 'mx-1' : ''"></div>
    <ArtIconButton
      class="switch-btn size-10"
      icon="ri:arrow-left-right-fill"
      @click="handleToggle"
    />
  </div>
</template>

<script setup lang="ts">
  defineProps<{
    showText: boolean
  }>()

  const emit = defineEmits<{
    toggle: []
  }>()

  const handleToggle = () => {
    emit('toggle')
  }
</script>

<style lang="scss" scoped>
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
      color: var(--first-level-icon-color);
    }
  }
</style>
