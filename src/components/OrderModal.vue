<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F2C3B]/60 backdrop-blur-md">
      <div class="bg-[#E8F0F5] border border-[#1E3B4F]/10 p-10 text-center max-w-sm mx-4 rounded-sm shadow-[0_30px_100px_rgba(15,44,59,0.4)] relative">
        <div class="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-[#E67E40] rounded-full flex items-center justify-center shadow-xl border-4 border-[#E8F0F5]">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        
        <div class="mt-8">
          <h3 class="text-3xl font-serif text-[#0F2C3B] mb-3">Reservation Confirmed</h3>
          <p class="text-[11px] uppercase tracking-[0.2em] text-[#3B8DB5] mb-6 leading-relaxed">
            Your culinary journey begins shortly. 
            {{ order.deliveryType === 'delivery' ? 'Our courier is en route.' : 'We await your arrival for pickup.' }}
          </p>
          
          <div class="py-4 border-y border-[#1E3B4F]/10 mb-8">
            <p class="text-[10px] text-[#3B8DB5] uppercase tracking-widest mb-1">Receipt Reference</p>
            <p class="text-lg font-serif text-[#0F2C3B]">#{{ order.id }}</p>
          </div>
          
          <button 
            @click="$emit('close')" 
            class="w-full py-4 bg-[#0F2C3B] text-[#E8F0F5] text-[10px] font-bold uppercase tracking-[0.3em] rounded-sm hover:bg-[#E67E40] transition-all duration-500 shadow-lg active:scale-95"
          >
            Continue Exploring
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  isOpen: Boolean,
  order: Object,
});

defineEmits(['close']);
</script>