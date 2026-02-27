<script setup lang="ts">
import { computed, ref } from 'vue'
import Experience1 from './experience-1/index.vue'
import Experience2 from './experience-2/index.vue'

const currentRoute = ref<string>('/experience-1')
const routes = [
  { path: '/experience-1', title: 'Experience 1', component: Experience1 },
  { path: '/experience-2', title: 'Experience 2', component: Experience2 },
]
const currentPage = computed(() => {
  return routes.find((route) => route.path === currentRoute.value)?.component
})

const changeCurrentPage = (route: string) => {
  currentRoute.value = route
}
</script>

<template>
  <div class="container">
    <div class="app">
      <nav class="nav">
        <menu role="menu" class="nav-menu">
          <li
            v-for="route in routes"
            role="menuItem"
            class="nav-item"
            :data-active="route.path === currentRoute"
            v-on:click="changeCurrentPage(route.path)"
          >
            {{ route.title }}
          </li>
        </menu>
      </nav>
      <main class="main">
        <component :is="currentPage" />
      </main>
    </div>
  </div>
</template>

<style scoped>
.container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.app {
  width: 90vw;
  height: 80vh;
  background-color: #3a4042;
  padding: 20px;
  border-radius: 20px;
  box-shadow: 10px 20px 20px 0 rgba(223, 226, 255, 0.5);
  display: flex;
  gap: 15px;
}
.nav {
  width: 300px;
  height: auto;
  padding: 30px 10px;
  background-color: rgba(254, 255, 247, 0.788);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.main {
  width: 100%;
  height: auto;
  flex-grow: 1;
  background-color: rgba(254, 255, 247, 0.788);
  border-radius: 20px;
  padding: 20px;
}
.nav-menu {
  padding: 10px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.nav-item {
  margin: 0;
  padding: 0;
  list-style: none;
  padding: 15px 20px;
  border-radius: 4px;
  font-family: 'Times New Roman', Times, serif;
  background-color: rgb(230, 230, 230);
  color: rgb(49, 48, 48);

  cursor: pointer;
  opacity: 80%;
}
.nav-item:hover {
  opacity: 100%;
  transition: ease-in-out 0.3s;
}
.nav-item[data-active='true'] {
  background-color: rgb(42, 49, 53);
  color: white;

  font-weight: 600;
  opacity: 100%;
}
</style>
