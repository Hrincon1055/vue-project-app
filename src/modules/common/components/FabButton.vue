<template>
  <button :class="['btn btn-circle btn-secondary fixed', position]" @click="$emit('click')">
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}
withDefaults(defineProps<Props>(), {
  position: 'bottom-right',
});

defineEmits(['click']);
</script>

<style scoped>
@reference "@/assets/main.css";
.bottom-right {
  @apply bottom-10 right-10;
}
.bottom-left {
  @apply bottom-10 left-10;
}
.top-right {
  @apply top-10 right-10;
}
.top-left {
  @apply top-10 left-10;
}
</style>
