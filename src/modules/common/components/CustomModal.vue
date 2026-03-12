<template>
  <dialog class="modal" :open="open">
    <div class="modal-box">
      <div class="border-b border-blue-500">
        <!-- Header -->
        <slot name="header" />
      </div>
      <div class="my-5">
        <h1>Body</h1>
        <slot name="body" />
      </div>
      <div class="border-t border-blue-500">
        <slot name="footer" />
      </div>
    </div>
  </dialog>
  <div
    v-if="open"
    class="modal-backdrop fixed top-10 left-0 z-10 bg-black opacity-50 w-screen h-screen"
  ></div>
</template>

<script setup lang="ts">
interface Props {
  open: boolean;
}

withDefaults(defineProps<Props>(), {
  open: false,
});
</script>

<style scoped></style>
