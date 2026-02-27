<script setup lang="ts">
import { ref } from 'vue'

const msg = 'Hello world'
const rawHtml = '<b>Rawhml Tester</b>'
const dynamicId = 'testerId'
const dynamicAttributes = {
  'data-open': true,
  'data-expanded': true,
}
const accesskey = 'bigger'

const counter = ref<number>(0)
const activeTrigger = ref<'mouseover' | 'click'>('click')
const handleChangeActiveTrigger = (newActiveTrigger: 'mouseover' | 'click') => {
  activeTrigger.value = newActiveTrigger
}

const increaseCounter = () => {
  counter.value += 1
}
</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
  <span>Msg: {{ msg }}</span>
  <div v-html="rawHtml" :id="dynamicId" v-bind="dynamicAttributes" :accesskey />

  <h1>
    Counter: <span class="counter">{{ counter }}</span>
  </h1>
  <div class="trigger-area" v-on:[activeTrigger]="increaseCounter">Trigger Area</div>
  <div class="toggle">
    <button
      class="on-hover-toggle"
      v-bind:data-active="activeTrigger === 'mouseover'"
      v-on:click="handleChangeActiveTrigger('mouseover')"
    >
      Increase on hover
    </button>
    <button
      class="on-click-toggle"
      v-bind:data-active="activeTrigger === 'click'"
      v-on:click="handleChangeActiveTrigger('click')"
    >
      Increase on click
    </button>
  </div>
</template>

<style scoped>
.counter {
  color: cadetblue;
}
.trigger-area {
  padding: 10px;
  border: 1px solid burlywood;
  background-color: bisque;
  border-radius: 8px;
  color: black;
  cursor: pointer;
  width: 200px;
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.toggle {
  margin-top: 20px;
  display: flex;
  gap: 10px;
}
.toggle > button {
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  background-color: snow;
  border: 2px solid silver;
}
.on-hover-toggle[data-active='true'] {
  background-color: cornflowerblue;
  border: 2px solid steelblue;
}
.on-click-toggle[data-active='true'] {
  background-color: tomato;
  border: 2px solid saddlebrown;
}
</style>
