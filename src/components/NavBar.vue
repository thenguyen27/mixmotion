<template>
  <nav>
    <div>
      <a href="#home" class="flex items-center gap-2" rel="noopener">
        <img src="/public/images/logo.png" alt="logo" srcset="" />
        <p>Velvet Pour</p>
      </a>
      <ul>
        <li v-for="(item, index) in menuItems" :key="index">
          <a :href="item.id">{{ item.title }}</a>
        </li>
      </ul>
    </div>
  </nav>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { navLinks } from "../../constants/index.js";

const menuItems = navLinks;
gsap.registerPlugin(ScrollTrigger);

const navRef = ref(null);

onMounted(() => {
    if (!navRef.value) return;
  const navTweeen = gsap.timeline({
    scrollTrigger: {
      trigger: "nav",
      start: "bottom top",
    },
  });

  navTweeen.fromTo("nav", {
    backgroundColor: "#00000050",
    backdropFilter: "blur(10px)",
    duration: 1,
    ease: "power1.inOut",
  });
});

defineProps({
  msg: String,
});
</script>
<style scoped></style>
