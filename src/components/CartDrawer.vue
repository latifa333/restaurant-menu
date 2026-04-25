<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-50 font-sans antialiased">
      <div class="absolute inset-0 bg-[#0F2C3B]/40 backdrop-blur-sm transition-opacity" @click="close"></div>
      <div class="absolute right-0 top-0 h-full w-full max-w-md bg-[#E8F0F5] shadow-[20px_0_60px_rgba(15,44,59,0.3)] flex flex-col border-l border-[#1E3B4F]/10">
        
        <div class="flex items-center justify-between p-8 border-b border-[#1E3B4F]/10 bg-white/30 backdrop-blur-md">
          <div>
            <h3 class="text-2xl font-serif text-[#0F2C3B]">Your Selection</h3>
            <p class="text-[10px] uppercase tracking-[0.2em] text-[#3B8DB5] mt-1">Curated Gastronomy</p>
          </div>
          <button @click="close" class="group flex items-center justify-center w-10 h-10 rounded-full border border-[#1E3B4F]/10 hover:bg-[#0F2C3B] hover:text-white transition-all duration-300">
            <span class="text-xl font-light">&times;</span>
          </button>
        </div>
        
        <div class="flex-1 overflow-y-auto p-8 space-y-8">
          <div v-if="items.length === 0" class="h-full flex flex-col items-center justify-center text-center py-12">
            <div class="w-20 h-20 rounded-full bg-[#D4E3EA] flex items-center justify-center mb-6">
              <span class="text-3xl">🍽️</span>
            </div>
            <p class="font-serif text-[#0F2C3B] text-lg">The table is empty</p>
            <p class="text-xs uppercase tracking-widest text-[#3B8DB5] mt-2">Explore our seasonal menu</p>
          </div>
          
          <div v-else class="space-y-6">
            <div v-for="item in items" :key="item.id" class="flex gap-6 group">
              <div class="relative overflow-hidden rounded-sm w-24 h-24 bg-[#D4E3EA]">
                <img :src="item.image" :alt="item.name" class="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div class="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div class="flex justify-between items-start">
                    <h4 class="font-serif text-[#0F2C3B] text-lg leading-tight">{{ item.name }}</h4>
                    <button @click="removeItem(item.id)" class="text-[10px] uppercase tracking-tighter text-[#3B8DB5] hover:text-[#E67E40] transition-colors">Remove</button>
                  </div>
                  <p class="text-[#E67E40] font-medium text-sm mt-1">${{ item.price }}</p>
                </div>
                
                <div class="flex items-center gap-4 mt-3">
                  <div class="flex items-center border border-[#1E3B4F]/10 rounded-full bg-white/50 px-2">
                    <button @click="updateQuantity(item.id, item.quantity - 1)" class="w-8 h-8 flex items-center justify-center text-[#1E3B4F] hover:text-[#E67E40] transition-colors">-</button>
                    <span class="text-xs font-bold w-6 text-center text-[#0F2C3B]">{{ item.quantity }}</span>
                    <button @click="updateQuantity(item.id, item.quantity + 1)" class="w-8 h-8 flex items-center justify-center text-[#1E3B4F] hover:text-[#E67E40] transition-colors">+</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div v-if="items.length > 0" class="p-8 border-t border-[#1E3B4F]/10 bg-white/30 backdrop-blur-md">
          <div class="space-y-3 mb-8">
            <div class="flex justify-between text-[11px] uppercase tracking-[0.1em]">
              <span class="text-[#3B8DB5]">Subtotal</span>
              <span class="text-[#0F2C3B]">${{ totals.subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-[11px] uppercase tracking-[0.1em]">
              <span class="text-[#3B8DB5]">Service Fee</span>
              <span class="text-[#0F2C3B]">${{ totals.deliveryFee.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between pt-4 mt-2 border-t border-[#1E3B4F]/10">
              <span class="font-serif text-[#0F2C3B] text-xl">Total</span>
              <span class="font-serif text-[#E67E40] text-2xl">${{ totals.total.toFixed(2) }}</span>
            </div>
          </div>
          
          <button @click="checkout" class="w-full py-5 bg-[#0F2C3B] text-[#E8F0F5] text-[11px] font-bold uppercase tracking-[0.3em] rounded-sm hover:bg-[#E67E40] transition-all duration-500 shadow-xl active:scale-[0.98]">
            Finalize Reservation
          </button>
          <p class="text-center text-[9px] uppercase tracking-[0.2em] text-[#3B8DB5] mt-4">Inclusive of seasonal taxes</p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  isOpen: Boolean,
  items: Array,
  totals: Object,
});

const emit = defineEmits(['close', 'update-quantity', 'remove', 'checkout']);

const close = () => emit('close');
const updateQuantity = (id, qty) => {
  if (qty > 0) emit('update-quantity', { itemId: id, quantity: qty });
};
const removeItem = (id) => emit('remove', id);
const checkout = () => emit('checkout');
</script>