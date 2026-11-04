import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import LazyImage from '@/components/LazyImage.vue'
import { reveal } from '@/utils/reveal'

const app = createApp(App)
app.component('LazyImage', LazyImage)
app.directive('reveal', reveal)
app.use(router).mount('#app')
