<template>
  <p
    class="relative mt-7.5 mb-5.5 text-base text-center text-g-600 before:absolute before:top-[10px] before:left-0 before:w-[100px] before:m-auto before:content-[''] before:border-b before:border-[var(--break-color)] after:absolute after:top-[10px] after:right-0 after:w-[100px] after:m-auto after:content-[''] after:border-b after:border-[var(--break-color)]"
    :style="style"
  >
    {{ title }}
  </p>
</template>

<script setup lang="ts">
  interface Props {
    title: string
    style?: Record<string, any>
  }

  defineProps<Props>()
</script>
