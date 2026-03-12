<template>
  <dialog id="my_modal_1" class="modal" :open="open">
    <div class="modal-box">
      <h3 class="text-lg font-bold">{{ title }}</h3>
      <p class="py-2">{{ subTitle }}</p>
      <div class="modal-action flex flex-col">
        <form method="dialog" @submit.prevent="submitValue">
          <input
            ref="inputRef"
            type="text"
            :placeholder="placeholder ?? 'Type here'"
            class="flex flex-1 input w-full"
            v-model="inputValue"
          />
          <!-- if there is a button in form, it will close the modal -->
          <div class="flex justify-end mt-5 gap-2">
            <button class="btn" @click="$emit('close')">Close</button>
            <button type="submit" class="btn btn-primary">Aceptar</button>
          </div>
        </form>
      </div>
    </div>
  </dialog>
  <div
    v-if="open"
    class="modal-backdrop fixed top-10 left-0 z-10 bg-black opacity-50 w-screen h-screen"
  ></div>
</template>

<script setup lang="ts">
/**Import */
import { nextTick, ref, watch } from 'vue';
/**props */
interface Props {
  open: boolean;
  placeholder?: string;
  title: string;
  subTitle?: string;
}
const props = defineProps<Props>();
/**data */
const inputValue = ref('');
const inputRef = ref<HTMLInputElement | null>(null);
const emits = defineEmits<{
  close: [void];
  value: [text: string];
}>();

watch(
  () => props.open,
  async (open) => {
    if (open) {
      await nextTick();
      inputRef.value?.focus();
    }
  },
);

const submitValue = () => {
  if (!inputValue.value) {
    inputRef.value?.focus();
    return;
  }
  emits('value', inputValue.value.trim());
  emits('close');
  inputValue.value = '';
};
</script>

<style scoped></style>
