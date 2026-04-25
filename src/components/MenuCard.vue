<template>
  <div ref="cardRef" class="card-inner opacity-0 translate-y-8 group bg-white/40 backdrop-blur-sm border border-[#1E3B4F]/10 overflow-hidden rounded-sm transition-all duration-700 hover:shadow-[0_20px_50px_rgba(15,44,59,0.1)]">
    <div class="relative h-64 overflow-hidden">
      <img 
        :src="item.image" 
        :alt="item.name"
        class="w-full h-full object-cover transition duration-1000 grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110"
      />
      <div class="absolute inset-0 bg-[#0F2C3B]/5 transition-opacity duration-700 group-hover:opacity-0"></div>
      
      <div class="absolute top-4 left-4 flex flex-col gap-2">
        <span v-if="item.popular" class="px-3 py-1 bg-[#E67E40] text-white text-[9px] uppercase tracking-[0.2em] rounded-full shadow-lg">Signature</span>
        <span v-if="item.spicy" class="px-3 py-1 bg-[#0F2C3B] text-white text-[9px] uppercase tracking-[0.2em] rounded-full shadow-lg">Infused Heat</span>
        <span v-if="item.vegetarian" class="px-3 py-1 bg-[#3B8DB5] text-white text-[9px] uppercase tracking-[0.2em] rounded-full shadow-lg">Botanical</span>
      </div>
    </div>
    
    <div class="p-8">
      <div class="flex items-start justify-between mb-4">
        <h3 class="text-2xl font-serif text-[#0F2C3B] leading-tight">{{ item.name }}</h3>
        <span class="text-xl font-serif text-[#E67E40] ml-4">${{ item.price }}</span>
      </div>
      
      <p class="text-[#3B8DB5] text-xs leading-relaxed tracking-wide mb-8 line-clamp-2 italic font-light">
        {{ item.description }}
      </p>
      
      <div class="flex items-center justify-between pt-6 border-t border-[#1E3B4F]/10">
        <div class="flex flex-col">
          <span class="text-[9px] uppercase tracking-[0.2em] text-[#3B8DB5]/60">Preparation</span>
          <span class="text-[11px] font-bold text-[#0F2C3B] uppercase tracking-widest">{{ item.prepTime }} Minutes</span>
        </div>
        
        <button 
          @click="$emit('add-to-cart', item)"
          class="relative overflow-hidden px-6 py-3 bg-[#0F2C3B] text-[#E8F0F5] text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm transition-all duration-500 hover:bg-[#E67E40] hover:scale-105 active:scale-95"
        >
          Add to Selection
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

defineProps(['item']);
defineEmits(['add-to-cart']);

const cardRef = ref(null);

onMounted(() => {
  const ctx = gsap.context(() => {
    gsap.to(cardRef.value, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: cardRef.value,
        start: 'top 92%',
        toggleActions: 'play none none none'
      }
    });
  }, cardRef.value);
});
</script>