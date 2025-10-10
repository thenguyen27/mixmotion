<template>
  <div id="app">
    <main>
      <NavBar></NavBar>
      <HeroSection></HeroSection>
      <Cocktails></Cocktails>
      <About></About>
      <Art></Art>
      <Menu></Menu>
      <Contact></Contact>
    </main>
  </div>
</template>
<script setup>
import NavBar from "./components/NavBar.vue";
import HeroSection from "./components/HeroSection.vue";
import Cocktails from "./components/Cocktails.vue";
import About from "./components/About.vue";
import Art from "./components/Art.vue";
import Menu from "./components/Menu.vue";
import Contact from "./components/Contact.vue";
import { onMounted } from "vue";

onMounted(() => {
  window.addEventListener('wheel', e => e.preventDefault(), { passive: false });
});

</script>
<style scoped></style>
