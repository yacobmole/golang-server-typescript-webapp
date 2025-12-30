<script setup lang="ts">
import { ref } from "vue";
import { type GreeterSuccess, greet } from "../lib/greet";

const data = ref<GreeterSuccess | null>(null);
const loading = ref(false);
const errored = ref(false);
const nameInput = ref("");

const fetchData = async () => {
  try {
    loading.value = true;
    errored.value = false;
    const result = await greet({ path: { name: nameInput.value } });
    data.value = result;
  } catch (error) {
    console.error(error);
    errored.value = true;
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="greeter">
    <input v-model="nameInput" type="text" placeholder="Enter your name" />
    <button type="button" @click="fetchData">Greet</button>
  </div>
  <div v-if="loading">Loading...</div>
  <div v-else-if="errored">Failed to greet</div>
  <div v-else-if="data">{{ data.message }}</div>
  <div v-else>Please enter your name</div>
</template>

<style scoped>
.greeter {
  display: flex;
  gap: 0.5rem;
  flex-direction: row;
  align-items: center;
}

.greeter input {
  width: 12rem;
}
</style>
