<template>
  <nav ref="navbarRef" class="sticky top-0 z-50 bg-[#E8F0F5]/80 backdrop-blur-xl border-b border-[#1E3B4F]/5">
    <div class="max-w-7xl mx-auto px-6 md:px-12 py-5">
      <div class="flex items-center justify-between">
        <div class="nav-item opacity-0 -translate-y-4 flex items-center gap-3 cursor-pointer group" @click="$emit('home')">
          <div class="w-10 h-10 bg-[#0F2C3B] rounded-full flex items-center justify-center text-white transition-transform duration-500 group-hover:rotate-12">
            <span class="text-xl">D.</span>
          </div>
          <span class="text-2xl font-serif tracking-tighter text-[#0F2C3B]">DRIZZLE</span>
        </div>
        
        <div class="hidden md:flex gap-10">
          <button 
            v-for="(cat, index) in categories" 
            :key="cat.id"
            @click="$emit('category', cat.id)"
            :class="[
              'nav-link opacity-0 -translate-y-4 text-[10px] uppercase tracking-[0.3em] transition-all duration-300 relative py-1',
              selectedCategory === cat.id 
                ? 'text-[#0F2C3B] font-bold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#E67E40]' 
                : 'text-[#3B8DB5] hover:text-[#0F2C3B]'
            ]"
          >
            {{ cat.name }}
          </button>
        </div>
        
        <div class="flex items-center gap-6">
          <div class="nav-item opacity-0 -translate-y-4 hidden sm:flex items-center gap-1 bg-white/40 p-1 rounded-full border border-[#1E3B4F]/10">
            <button 
              @click="$emit('delivery', 'pickup')"
              :class="[
                'px-5 py-1.5 rounded-full text-[9px] uppercase tracking-widest transition-all duration-500',
                deliveryType === 'pickup' ? 'bg-[#0F2C3B] text-white shadow-md' : 'text-[#3B8DB5] hover:bg-[#D4E3EA]'
              ]"
            >
              Pickup
            </button>
            <button 
              @click="$emit('delivery', 'delivery')"
              :class="[
                'px-5 py-1.5 rounded-full text-[9px] uppercase tracking-widest transition-all duration-500',
                deliveryType === 'delivery' ? 'bg-[#0F2C3B] text-white shadow-md' : 'text-[#3B8DB5] hover:bg-[#D4E3EA]'
              ]"
            >
              Delivery
            </button>
          </div>
          
          <button @click="$emit('toggle-cart')" class="nav-item opacity-0 -translate-y-4 relative p-2 group">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0F2C3B" stroke-width="1.5" stroke-linecap="square">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span v-if="cartCount > 0" class="absolute top-0 right-0 w-4 h-4 bg-[#E67E40] rounded-full text-white text-[8px] font-bold flex items-center justify-center border-2 border-[#E8F0F5]">
              {{ cartCount }}
            </span>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';

const props = defineProps({
  selectedCategory: String,
  deliveryType: String,
  categories: Array,
  cartCount: Number,
});

defineEmits(['home', 'category', 'delivery', 'toggle-cart']);

const navbarRef = ref(null);

onMounted(() => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });

    tl.to('.nav-item', { 
      opacity: 1, 
      y: 0, 
      stagger: 0.1 
    })
    .to('.nav-link', { 
      opacity: 1, 
      y: 0, 
      stagger: 0.05 
    }, '-=0.8');
    
  }, navbarRef.value);
});
</script>