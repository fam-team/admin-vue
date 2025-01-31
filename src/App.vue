<script setup></script>

<template>
  <div class="app">
    <Toast />
    <ConfirmDialog
      :draggable="false"
      :style="{ fontFamily: 'Poppins' }"
    ></ConfirmDialog>
    <router-view />
  </div>
</template>

<style scoped></style>
