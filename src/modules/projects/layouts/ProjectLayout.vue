<template>
  <div class="">
    <TopMenu />
    <main class="flex flex-row">
      <SideMenu />
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import TopMenu from '@/modules/common/components/TopMenu.vue';
import SideMenu from '../components/SideMenu.vue';
</script>

<style scoped></style>
