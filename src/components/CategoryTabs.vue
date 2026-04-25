<template>
  <div ref="containerRef" class="flex flex-wrap gap-4 justify-center py-12">
    <button
      v-for="cat in categories"
      :key="cat.id"
      @click="$emit('select', cat.id)"
      :class="[
        'category-btn opacity-0 translate-y-8 px-8 py-2.5 rounded-full text-[10px] uppercase tracking-[0.3em] transition-all duration-500 border',
        selectedCategory === cat.id
          ? 'bg-[#E67E40] border-[#E67E40] text-white shadow-lg shadow-[#E67E40]/20'
          : 'bg-white border-[#1E3B4F]/10 text-[#3B8DB5] hover:border-[#3B8DB5]/40 hover:bg-[#D4E3EA]'
      ]"
    >
      {{ cat.name }}
    </button>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

defineProps({
  categories: Array,
  selectedCategory: String,
});

defineEmits(['select']);

const containerRef = ref(null);

onMounted(() => {
  const ctx = gsap.context(() => {
    gsap.to('.category-btn', {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: containerRef.value,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });
  }, containerRef.value);
});
</script>