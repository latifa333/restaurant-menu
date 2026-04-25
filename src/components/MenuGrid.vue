<template>
  <div ref="gridRef" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14 py-10">
    <MenuCard
      v-for="item in items"
      :key="item.id"
      :item="item"
      @add-to-cart="$emit('add-to-cart', item)"
      class="menu-item-card opacity-0 translate-y-16 first:md:col-span-2 first:lg:col-span-1"
    />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MenuCard from './MenuCard.vue';

gsap.registerPlugin(ScrollTrigger);

defineProps(['items']);
defineEmits(['add-to-cart']);

const gridRef = ref(null);

onMounted(() => {
  const ctx = gsap.context(() => {
    const cards = gsap.utils.toArray('.menu-item-card');
    
    cards.forEach((card) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      });
    });
  }, gridRef.value);
});
</script>