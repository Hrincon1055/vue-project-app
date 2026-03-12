<template>
  <div class="overflow-x-auto w-full">
    <table class="table">
      <thead>
        <tr>
          <th></th>
          <th>Proyecto</th>
          <th>Tareas</th>
          <th>Avance</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(project, index) in projectStore.projectWithCompletion"
          :key="project.id"
          class="hover"
        >
          <th>{{ index + 1 }}</th>
          <td>{{ project.name }}</td>
          <td>{{ project.taskCount }}</td>
          <td>
            <progress
              class="progress progress-primary w-56"
              :value="project.completion"
              max="100"
            ></progress>
            {{ project.completion }}%
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <InputModal
    :open="modalOpen"
    @close="modalOpen = false"
    @value="projectStore.addProject"
    placeholder="Name"
    title="Nuevo proyecto"
    sub-title="Dale un nombre único a tu proyecto"
  />
  <CustomModal :open="custonModalOpen">
    <template #header>
      <h1 class="text-3xl">Titulo de modal</h1>
    </template>
    <template #body>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad cumque quia aliquid sint?
        Numquam voluptate nulla maiores qui nisi odit molestias totam? Error, optio veritatis magnam
        vel nesciunt mollitia et.
      </p>
    </template>
    <template #footer>
      <div class="flex justify-end mt-2 gap-2">
        <button @click="custonModalOpen = false" class="btn">Close</button>
        <button class="btn btn-primary">Aceptar</button>
      </div>
    </template>
  </CustomModal>
  <FabButton @click="modalOpen = true">
    <AddCircle />
  </FabButton>
  <FabButton @click="custonModalOpen = true" position="bottom-left">
    <AddCircle />
  </FabButton>
</template>

<script setup lang="ts">
import CustomModal from '@/modules/common/components/CustomModal.vue';
import FabButton from '@/modules/common/components/FabButton.vue';
import InputModal from '@/modules/common/components/InputModal.vue';
import AddCircle from '@/modules/common/icons/AddCircle.vue';
import { ref } from 'vue';
import { useProjectsStore } from '../store/projects.store';

/**code */
const modalOpen = ref(false);
const custonModalOpen = ref(false);
const projectStore = useProjectsStore();
</script>

<style scoped></style>
