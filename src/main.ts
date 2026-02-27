import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.config.errorHandler = (e) => {
  console.log(e)
}
app.config.globalProperties = {
  name: 'Kanat',
}
app.mount('#app')
