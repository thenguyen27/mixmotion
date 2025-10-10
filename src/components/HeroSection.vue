<template>
  <section id="hero" class="noisy">
    <h1 class="title">MOJITO</h1>
    <img
      src="//images/hero-left-leaf.png"
      alt="left leaf"
      srcset=""
      class="left-leaf"
    />

    <img
      src="//images/hero-right-leaf.png"
      alt="right leaf"
      srcset=""
      class="right-leaf"
    />

    <div class="body">
      <div class="content">
        <div class="space-y-5 hidden md:block">
          <p>Cool. Srisp. Classic.</p>
          <p class="subtitle">
            Sip the Spirit <br />
            of Summer
          </p>
        </div>

        <div class="view-cocktails">
          <p>
            Each cocktail is crafted with fresh ingredients and vibrant
            creativity, bringing a touch of nature to your glass.
          </p>
          <a href="#cocktails">View Cocktails</a>
        </div>
      </div>
    </div>
  </section>
  <div class="video absolute inset-0">
    <video ref="videoRef" muted playsInline preload="auto">
      <source src="/videos/output.mp4" type="video/mp4" />
    </video>
  </div>
</template>

<script setup>
import { onMounted, ref, nextTick } from "vue";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "@vueuse/core";

gsap.registerPlugin(SplitText, ScrollTrigger);

const heroRef = ref(null);
const videoRef = ref(null);

onMounted(async () => {
  await nextTick();
  const heroSplit = new SplitText(".title", { type: "chars, words" });
  const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

  heroSplit.chars.forEach((char) => {
    char.classList.add("text-gradient");
  });

  gsap.from(heroSplit.chars, {
    yPercent: 100,
    duration: 1.8,
    ease: "expo.out",
    stagger: 0.05,
  });

  gsap.from(paragraphSplit.lines, {
    opacity: 0,
    yPercent: 100,
    duration: 1.8,
    ease: "expo.out",
    stagger: 0.06,
    delay: 1,
  });

  gsap
    .timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(
      ".right-leaf",
      {
        y: 200,
      },
      0
    )
    .to(
      ".left-leaf",
      {
        y: -200,
      },
      0
    );

  const isMobile = useMediaQuery("(max-width: 768px)");

  const startValue = !isMobile ? "top 50%" : "center 60%";
  const endValue = !isMobile ? "120% top" : "bottom top";

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "video",
      start: startValue,
      end: endValue,
      scrub: true,
      pin: true,
    },
  });
  // if (!videoRef.value) return;
  videoRef.value.onloadedmetadata = () => {
    tl.to(videoRef.value, {
      currentTime: videoRef.value.duration,
    });
  };
});
</script>

<style scoped></style>
