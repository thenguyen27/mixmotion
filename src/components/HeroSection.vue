<template>
  <section id="hero" class="noisy">
    <h1 class="title">MOJITO</h1>
    <img
      src="/public//images/hero-left-leaf.png"
      alt="left leaf"
      srcset=""
      class="left-leaf"
    />

    <img
      src="/public//images/hero-right-leaf.png"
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
            Every cocktail on our menu is a blend of premium ingredients,
            creative flair, and timeless recipes — designed to delight your
            senses.
          </p>
          <a href="#cocktails">View Cocktails</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

const heroRef = ref(null);

onMounted(() => {
  const heroSplit = new SplitText(".title", { type: "chars, words" });
  const paragraphSplit = new SplitText(".subtitle", { type: "lines" });
  console.log("sss" + heroSplit);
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
});
</script>

<style scoped></style>
