import { createStore } from 'vuex';
import { menuItems } from '../data/menu';

export default createStore({
  state: {
    menu: menuItems,
    cart: [],
    selectedCategory: 'all',
    deliveryType: 'delivery',
    showOrderModal: false,
    lastOrder: null,
    isCartOpen: false,
  },

  getters: {
    filteredMenu: (state) => {
      if (state.selectedCategory === 'all') {
        return state.menu;
      }
      return state.menu.filter(item => item.category === state.selectedCategory);
    },
    
    categories: () => {
      const cats = ['all', ...new Set(menuItems.map(item => item.category))];
      return cats.map(cat => ({
        id: cat,
        name: cat.charAt(0).toUpperCase() + cat.slice(1),
      }));
    },
    
    cartCount: (state) => {
      return state.cart.reduce((sum, item) => sum + item.quantity, 0);
    },
    
    cartTotal: (state) => {
      const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const deliveryFee = state.deliveryType === 'delivery' ? 4.99 : 0;
      const tax = subtotal * 0.1;
      return {
        subtotal,
        deliveryFee,
        tax,
        total: subtotal + deliveryFee + tax,
      };
    },
    
    cartItems: (state) => state.cart,
  },

  mutations: {
    SET_CATEGORY(state, category) {
      state.selectedCategory = category;
    },
    
    SET_DELIVERY_TYPE(state, type) {
      state.deliveryType = type;
    },
    
    TOGGLE_CART(state) {
      state.isCartOpen = !state.isCartOpen;
    },
    
    CLOSE_CART(state) {
      state.isCartOpen = false;
    },
    
    OPEN_CART(state) {
      state.isCartOpen = true;
    },
    
    ADD_TO_CART(state, item) {
      const existing = state.cart.find(cartItem => cartItem.id === item.id);
      if (existing) {
        existing.quantity++;
      } else {
        state.cart.push({ ...item, quantity: 1 });
      }
      localStorage.setItem('restaurant-cart', JSON.stringify(state.cart));
    },
    
    REMOVE_FROM_CART(state, itemId) {
      state.cart = state.cart.filter(item => item.id !== itemId);
      localStorage.setItem('restaurant-cart', JSON.stringify(state.cart));
    },
    
    UPDATE_QUANTITY(state, { itemId, quantity }) {
      const item = state.cart.find(item => item.id === itemId);
      if (item && quantity > 0) {
        item.quantity = quantity;
      } else if (quantity === 0) {
        state.cart = state.cart.filter(item => item.id !== itemId);
      }
      localStorage.setItem('restaurant-cart', JSON.stringify(state.cart));
    },
    
    CLEAR_CART(state) {
      state.cart = [];
      localStorage.removeItem('restaurant-cart');
    },
    
    SHOW_ORDER_MODAL(state, show) {
      state.showOrderModal = show;
    },
    
    SET_LAST_ORDER(state, order) {
      state.lastOrder = order;
    },
    
    LOAD_CART(state) {
      const savedCart = localStorage.getItem('restaurant-cart');
      if (savedCart) {
        state.cart = JSON.parse(savedCart);
      }
    },
  },

  actions: {
    addToCart({ commit }, item) {
      commit('ADD_TO_CART', item);
    },
    
    placeOrder({ commit, state }) {
      const order = {
        id: Date.now(),
        items: [...state.cart],
        total: state.cartTotal.total,
        deliveryType: state.deliveryType,
        timestamp: new Date().toLocaleString(),
      };
      commit('SET_LAST_ORDER', order);
      commit('CLEAR_CART');
      commit('SHOW_ORDER_MODAL', true);
      
      setTimeout(() => {
        commit('SHOW_ORDER_MODAL', false);
      }, 3000);
    },
  },
});