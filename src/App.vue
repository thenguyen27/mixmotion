<template>
  <div id="app">
    <main>
      <NavBar></NavBar>
      <HeroSection></HeroSection>
      <Cocktails></Cocktails>
      <About></About>
    </main>
  </div>
</template>
<script setup>
import NavBar from "./components/NavBar.vue";
import HeroSection from "./components/HeroSection.vue";
import Cocktails from "./components/Cocktails.vue";
import About from "./components/About.vue";
</script>
<style scoped></style>
