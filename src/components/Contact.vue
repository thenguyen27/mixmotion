<template>
  <footer id="contact" class="relative overflow-hidden">
    <!-- Lá hai bên -->
    <img
      src="/images/footer-right-leaf.png"
      alt="leaf-right"
      id="f-right-leaf"
    />
    <img
      src="/images/footer-left-leaf.png"
      alt="leaf-left"
      id="f-left-leaf"
    />

    <div class="content">
      <h2>Where to Find Us</h2>

      <div>
        <h3>Visit Our Bar</h3>
        <p>Go Vap, Ho Chi Minh City, Vietnam</p>
      </div>

      <div>
        <h3>Contact Us</h3>
        <p>+84 84 838 68..</p>
        <p>t.thenguyen27@gmail.com</p>
      </div>

      <div>
        <h3>Open Every Day</h3>
        <p v-for="time in openingHours" :key="time.day">
          {{ time.day }} : {{ time.time }}
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { onMounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { openingHours, socials } from "../../constants/index.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

onMounted(() => {
  // SplitText
  const titleSplit = new SplitText("#contact h2", { type: "words" });

  // Timeline
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#contact",
      start: "top center",
    },
    ease: "power1.inOut",
  });

  timeline
    .from(titleSplit.words, {
      opacity: 0,
      yPercent: 100,
      stagger: 0.02,
    })
    .from("#contact h3, #contact p", {
      opacity: 0,
      yPercent: 100,
      stagger: 0.02,
    })
    .to("#f-right-leaf", {
      y: "-50",
      duration: 1,
      ease: "power1.inOut",
    })
    .to(
      "#f-left-leaf",
      {
        y: "-50",
        duration: 1,
        ease: "power1.inOut",
      },
      "<"
    );
});
</script>

<style scoped>
footer {
  background-color: #000;
  color: #fff;
  position: relative;
  overflow: hidden;
}
</style>
