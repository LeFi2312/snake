import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')

const mainMenue = document.getElementById("main-menue");
const MickeyScreen = document.getElementById("mickey-screen");
const LooneyScreen = document.getElementById("looney-screen");
const OldestScreen = document.getElementById("oldest-screen");
const MickeyBtn = document.getElementById("mickey-start-btn");
const LooneyBtn = document.getElementById("looney-start-btn");
const Oldest = document.getElementById("oldest-start-btn");


MickeyBtn.addEventListener("click", (event) => {
    console.log("newpage=ok")
});


  

