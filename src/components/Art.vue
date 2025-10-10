<template>
  <div id="art">
    <div class="container mx-auto h-full pt-20">
      <h2 class="will-fade">The art</h2>
      <div class="content">
        <ul class="space-y-4 will-fade">
          <li
            v-for="(item, index) in goodLists"
            :key="index"
            class="flex items-center justify-start gap-2"
          >
            <img src="/images/check.png" alt="check" srcset="" />
            <p class="md:w-fit w-60">{{ item }}</p>
          </li>
        </ul>
        <div class="cocktail-img">
          <img
            class="abs-center masked-img size-full object-contain"
            ref="artRef"
            src="/images/under-img.jpg"
            alt="art"
          />
        </div>
        <ul class="space-y-4 will-fade">
          <li
            v-for="(item, index) in featureLists"
            :key="index"
            class="flex items-center justify-start gap-2"
          >
            <img src="/images/check.png" alt="check" srcset="" />
            <p class="md:w-fit w-60">{{ item }}</p>
          </li>
        </ul>
      </div>
      <div class="masked-container">
        <h2 class="will-fade">Sip-Worthy Perfection</h2>
        <div id="masked-content">
          <h3>Made with Craft, Poured with Passion</h3>
          <p>
            This isn't just a drink. It's a carefully crafted experience moment
            made just for you.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { featureLists, goodLists } from "../../constants";
import { onMounted, ref } from "vue";
import { gsap } from "gsap";
import { useMediaQuery } from "@vueuse/core";
const artRef = ref(null);

const isMobile = useMediaQuery("(max-width: 768px)");
const start = isMobile.value ? "top 20%" : "top top";
onMounted(() => {
  const maskTimeLine = gsap.timeline({
    scrollTrigger: {
      trigger: "#art",
      start: start,
      end: "bottom center",
      scrub: 1.3,
      pin: true,
    },
  });

  maskTimeLine.to(".will-fade", {
    opacity: 0,
    stagger: 0.3,
    ease: "power1.inOut",
  })
  .to(
    '.masked-img',
    {
     scale: 1.3, maskPosition: 'center', maskSize: '400%',
     duration: 1, ease: 'power1.inOut'
    }
  )
  .to('#masked-content', {opacity: 1, duration: 1, ease: 'power1.inOut'})  
  ;
});
</script>
