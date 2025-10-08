import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { SplitText } from 'gsap/all'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, SplitText);

createApp(App).mount('#app')
