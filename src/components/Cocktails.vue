<template>
  <section id="cocktails" class="noisy">
    <img
      src="/public/images/cocktail-left-leaf.png"
      alt="left-leaf"
      id="c-left-leaf"
      srcset=""
    />
    <img
      src="/public/images/cocktail-right-leaf.png"
      alt="right-leaf"
      id="c-right-leaf"
      srcset=""
    />

    <div class="list">
      <div class="popular">
        <h2>Most popular cocktails:</h2>
        <ul>
          <li v-for="drink in list" :key="drink.id">
            <div class="md:me-28">
              <h3>{{ drink.name }}</h3>
              <p>{{ drink.country }} | {{ drink.detail }}</p>
            </div>
            <span>- {{ drink.price }}</span>
          </li>
        </ul>
      </div>
      <div class="loved">
        <h2>Most love mocktails:</h2>
        <ul>
          <li v-for="mockDrink in mockList" :key="mockDrink.id">
            <div class="me-28">
              <h3>{{ mockDrink.name }}</h3>
              <p>{{ mockDrink.country }} | {{ mockDrink.detail }}</p>
            </div>
            <span>- {{ mockDrink.price }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { cocktailLists } from "../../constants";
import { mockTailLists } from "../../constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const list = cocktailLists;
const mockList = mockTailLists;

const cocktailRef = ref(null);

onMounted(() => {
    const parallaxTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#cocktails",
            start: "top 30%",
            end: "bottom top",
            scrub: true,
        },
    });

    parallaxTl.from('#c-left-leaf', { x: -100, y: 100,}, 0);
    parallaxTl.from('#c-right-leaf', { x: 100, y: 100}, 0);
});

</script>
