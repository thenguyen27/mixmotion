<template>
  <section id="menu" aria-labelledby="menu-heading">
    <img
      src="/images/slider-left-leaf.png"
      alt="slider-left-leaf"
      srcset=""
      id="m-left-leaf"
    />
    <img
      src="/images/slider-right-leaf.png"
      alt="slider-right-leaf"
      srcset=""
      id="m-right-leaf"
    />

    <h2 id="menu-heading" class="sr-only">Cocktail menu</h2>
    <nav class="cocktail-tabs" aria-label="Cocktail menu">
      <button
        v-for="(cocktail, index) in allCocktails"
        :key="cocktail.id"
        :class="[
          index === currentIndex
            ? 'text-white border-white'
            : 'text-white/50 border-white/50',
        ]"
        @click="goToSilde(index)"
      >
        {{ cocktail.name }}
      </button>
    </nav>
    <div class="content">
      <div class="arrows">
        <button class="text-left" @click="goToSilde(currentIndex - 1)">
          <span>{{ prevCocktail.name }}</span>
          <img
            src="/images/right-arrow.png"
            alt="right-arrow"
            srcset=""
          />
        </button>
        <button class="text-left" @click="goToSilde(currentIndex + 1)">
          <span>{{ nextCocktail.name }}</span>
          <img src="/images/left-arrow.png" alt="left-arrow" srcset="" />
        </button>
      </div>
      <div class="cocktail">
        <img :src="currentCocktail.image" alt="" srcset="" />
      </div>

      <div class="recipe">
        <div class="info" ref="contentRef">
          <p>Recipe fpr:</p>
          <p id="title" ref="titleRef">{{ currentCocktail.name }}</p>
        </div>

        <div class="details">
          <h2>{{ currentCocktail.title }}</h2>
          <p>{{ currentCocktail.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { allCocktails } from "../../constants/index.js";
import { onMounted, ref, computed, watch } from "vue";
import { gsap } from "gsap";

const menuItems = allCocktails;
const totalItems = menuItems.length;
const currentIndex = ref(0);
const contentRef = ref(null);
const titleRef = ref(null);

const goToSilde = (index) => {
  currentIndex.value = (index + totalItems) % totalItems;
};

const getCocktailAt = (offset) => {
  return menuItems[(currentIndex.value + offset + totalItems) % totalItems];
};

const currentCocktail = computed(() => getCocktailAt(0));
const prevCocktail = computed(() => getCocktailAt(-1));
const nextCocktail = computed(() => getCocktailAt(1));
watch(currentIndex, () => {
  gsap.fromTo(
    titleRef.value,
    { opacity: 0 },
    { opacity: 1, duration: 1, ease: "power2.out" }
  );

  gsap.fromTo(
    '.cocktail img',
    { opacity: 0, xPercent: -100 },
    { xPercent: 0, opacity: 1, duration: 1, ease: "power1.inOut" }
  );

  gsap.fromTo(
    '.details h2',
    { opacity: 0, yPercent: 100 },
    { yPercent: 0, opacity: 100, ease: "power1.inOut" }
  );

  gsap.fromTo(
    '.details p',
    { opacity: 0, yPercent: 100 },
    { yPercent: 0, opacity: 100, ease: "power1.inOut" }
  );
});
</script>
