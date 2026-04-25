<template>
  <div class="min-h-screen bg-[#E8F0F5] font-sans text-[#1E3B4F]">
    <Navbar 
      :selected-category="selectedCategory"
      :delivery-type="deliveryType"
      :categories="categories"
      :cart-count="cartCount"
      @home="resetCategory"
      @category="setCategory"
      @delivery="setDelivery"
      @toggle-cart="toggleCart"
    />
    
    <HeroSection v-if="selectedCategory === 'all'" />
    
    <main class="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <div class="flex flex-col items-center">
        <CategoryTabs 
          :categories="categories"
          :selected-category="selectedCategory"
          @select="setCategory"
        />
      </div>
      
      <div class="mt-16">
        <div class="flex items-center gap-4 mb-12">
          <span class="h-[1px] flex-1 bg-[#1E3B4F]/10"></span>
          <h2 class="text-[10px] uppercase tracking-[0.4em] text-[#3B8DB5] font-bold">
            Curated Menu Selection
          </h2>
          <span class="h-[1px] flex-1 bg-[#1E3B4F]/10"></span>
        </div>

        <MenuGrid 
          :items="filteredMenu"
          @add-to-cart="addToCart"
        />
      </div>
    </main>
    
    <Footer />
    
    <CartDrawer
      :is-open="isCartOpen"
      :items="cartItems"
      :totals="cartTotal"
      @close="closeCart"
      @update-quantity="updateQuantity"
      @remove="removeFromCart"
      @checkout="placeOrder"
    />
    
    <OrderModal
      :is-open="showOrderModal"
      :order="lastOrder"
      @close="closeOrderModal"
    />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import Navbar from './components/Navbar.vue';
import HeroSection from './components/HeroSection.vue';
import CategoryTabs from './components/CategoryTabs.vue';
import MenuGrid from './components/MenuGrid.vue';
import Footer from './components/Footer.vue';
import CartDrawer from './components/CartDrawer.vue';
import OrderModal from './components/OrderModal.vue';

const store = useStore();

const selectedCategory = computed(() => store.state.selectedCategory);
const deliveryType = computed(() => store.state.deliveryType);
const categories = computed(() => store.getters.categories);
const filteredMenu = computed(() => store.getters.filteredMenu);
const cartCount = computed(() => store.getters.cartCount);
const cartTotal = computed(() => store.getters.cartTotal);
const cartItems = computed(() => store.getters.cartItems);
const isCartOpen = computed(() => store.state.isCartOpen);
const showOrderModal = computed(() => store.state.showOrderModal);
const lastOrder = computed(() => store.state.lastOrder);

const setCategory = (category) => {
  store.commit('SET_CATEGORY', category);
  window.scrollTo({ top: 450, behavior: 'smooth' });
};

const setDelivery = (type) => {
  store.commit('SET_DELIVERY_TYPE', type);
};

const resetCategory = () => {
  store.commit('SET_CATEGORY', 'all');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const addToCart = (item) => {
  store.dispatch('addToCart', item);
};

const removeFromCart = (id) => {
  store.commit('REMOVE_FROM_CART', id);
};

const updateQuantity = ({ itemId, quantity }) => {
  store.commit('UPDATE_QUANTITY', { itemId, quantity });
};

const toggleCart = () => {
  store.commit('TOGGLE_CART');
};

const closeCart = () => {
  store.commit('CLOSE_CART');
};

const placeOrder = () => {
  store.dispatch('placeOrder');
  closeCart();
};

const closeOrderModal = () => {
  store.commit('SHOW_ORDER_MODAL', false);
};

onMounted(() => {
  store.commit('LOAD_CART');
});
</script>