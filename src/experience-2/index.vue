<script setup lang="ts">
import { reactive, ref } from 'vue'
import gifSrc from './test2.gif'
const hovered = ref(false)
const tabs = [
  { label: 'Tab 1', value: 'tab1' },
  { label: 'Tab 2', value: 'tab2' },
  { label: 'Tab 3', value: 'tab3' },
]
const currentTab = ref('tab1')
const formData = reactive({
  name: undefined,
  age: undefined,
  gender: undefined,
})
const onSubmit = (e?: SubmitEvent) => {
  console.log(e)
  alert(JSON.stringify(formData))
}
</script>

<template>
  <div class="flex flex-col gap-[40px]">
    <div
      class="h-[40px] w-[200px] flex justify-center items-center relative transition-colors duration-150"
      :class="{ 'bg-red-50': hovered }"
      v-on:mouseover="
        () => {
          hovered = true
        }
      "
      v-on:mouseout="
        () => {
          hovered = false
        }
      "
      :data-hovered="hovered"
    >
      <h1>Tooltip ({{ hovered }})</h1>
      <dialog
        :open="hovered"
        class="w-[220px] top-[110%] left-[50%] -translate-x-[50%] z-50 bg-white p-4 rounded-md shadow-md"
        :class="['transition-all duration-150']"
      >
        <p>Tooltip Dialog</p>
      </dialog>
    </div>

    <div class="flex flex-col gap-[20px]">
      <div class="flex gap-[10px] items-end">
        <menu class="flex gap-[20px] border-b-1 border-b-gray-400 grow w-full h-fit" role="menu">
          <li
            v-for="(tab, index) in tabs"
            :key="index"
            v-on:click="
              () => {
                currentTab = tab.value
              }
            "
            class="cursor-pointer h-fit py-[10px]"
            :class="{ 'border-b-1 border-b-black': currentTab === tab.value }"
            :data-active="currentTab === tab.value"
          >
            {{ tab.label }}
          </li>
        </menu>
        <button
          class="w-[150px] shrink-0 bg-purple-800 text-white p-[10px] rounded-md"
          v-show="['tab2', 'tab3'].includes(currentTab)"
        >
          See more
        </button>
      </div>
      <div>
        <div v-if="currentTab === 'tab1'">
          <form
            v-on:submit.prevent="onSubmit"
            @keyup.ctrl.shift="
              (event) => {
                if (event.key === 'S') onSubmit()
              }
            "
            class="flex flex-col gap-[20px] w-[300px]"
          >
            <input
              v-model.lazy="formData.name"
              class="bg-white border-1 border-gray-400 p-[5px] rounded-md"
              placeholder="Name"
            />
            <input
              type="number"
              placeholder="Age"
              :value="formData.age"
              @input="
                (event) => {
                  const age = event.target.value
                  if (!age || (age >= 0 && age <= 120)) formData.age = age
                }
              "
              class="bg-white border-1 border-gray-400 p-[5px] rounded-md"
            />

            <div class="flex gap-[20px]">
              <div>
                <input
                  type="radio"
                  id="male"
                  value="male"
                  aria-label="Male"
                  v-model="formData.gender"
                />
                <label for="male"> Male </label>
              </div>
              <div>
                <input
                  type="radio"
                  id="female"
                  value="female"
                  aria-label="Female"
                  v-model="formData.gender"
                />
                <label for="female"> Female </label>
              </div>
            </div>
            <button type="submit" class="bg-violet-700 text-white p-[5px] rounded-md">
              Submit
            </button>
          </form>
          <div class="mt-[20px]">
            <ul>
              <li v-for="(value, key) in formData">
                {{ key }} : <b>{{ value || 'Не указано' }}</b>
              </li>
            </ul>
          </div>
        </div>
        <div v-else-if="currentTab === 'tab2'">
          <h3>This is Tab 2 Content</h3>
        </div>
        <div v-else>
          <h3>This is Tab 3 Content</h3>
        </div>
      </div>
    </div>
  </div>

  <div>
    <h1>My GIF</h1>
    <img :src="gifSrc" alt="A cool GIF" />
  </div>
</template>

<style scoped></style>
