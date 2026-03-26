import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    products: [
  { id: 1, name: "iPhone 13", price: 70000, image: "https://picsum.photos/200?random=1" },
  { id: 2, name: "Samsung Galaxy S21", price: 65000, image: "https://picsum.photos/200?random=2" },
  { id: 3, name: "OnePlus 9", price: 50000, image: "https://picsum.photos/200?random=3" },
  { id: 4, name: "Laptop HP", price: 60000, image: "https://picsum.photos/200?random=4" },
  { id: 5, name: "Dell Inspiron", price: 55000, image: "https://picsum.photos/200?random=5" },
  { id: 6, name: "MacBook Air", price: 90000, image: "https://picsum.photos/200?random=6" },
  { id: 7, name: "Sony Headphones", price: 8000, image: "https://picsum.photos/200?random=7" },
  { id: 8, name: "Boat Speaker", price: 3000, image: "https://picsum.photos/200?random=8" },
  { id: 9, name: "Smart Watch", price: 5000, image: "https://picsum.photos/200?random=9" },
  { id: 10, name: "Mi TV", price: 40000, image: "https://picsum.photos/200?random=10" },
  { id: 11, name: "LG Refrigerator", price: 30000, image: "https://picsum.photos/200?random=11" },
  { id: 12, name: "Washing Machine", price: 25000, image: "https://picsum.photos/200?random=12" },
  { id: 13, name: "Gaming Mouse", price: 1500, image: "https://picsum.photos/200?random=13" },
  { id: 14, name: "Keyboard RGB", price: 2500, image: "https://picsum.photos/200?random=14" },
  { id: 15, name: "Bluetooth Earbuds", price: 2000, image: "https://picsum.photos/200?random=15" },
  { id: 16, name: "Power Bank", price: 1200, image: "https://picsum.photos/200?random=16" },
  { id: 17, name: "Tablet Samsung", price: 30000, image: "https://picsum.photos/200?random=17" },
  { id: 18, name: "Canon Camera", price: 45000, image: "https://picsum.photos/200?random=18" },
  { id: 19, name: "Nike Shoes", price: 5000, image: "https://picsum.photos/200?random=19" },
  { id: 20, name: "Backpack", price: 1500, image: "https://picsum.photos/200?random=20" }
],
    cart: [],  
     search: "" // 🛒 cart state
  },

  // ✅ GETTERS
  getters: {
    products: (state) => state.products,

    productById: (state) => (id) => {
      return state.products.find(p => p.id == id);
    },

    cart: (state) => state.cart,

    cartCount: (state) => state.cart.length,

    cartTotal: (state) => {
      return state.cart.reduce((total, item) => total + item.price, 0);
    }
  },

  // ✅ MUTATIONS (change state)
  mutations: {
    ADD_TO_CART(state, product) {
      state.cart.push(product);
    },

    REMOVE_FROM_CART(state, index) {
      state.cart.splice(index, 1);
    }
  },

  // ✅ ACTIONS (call mutations)
  actions: {
    addToCart({ commit }, product) {
      commit("ADD_TO_CART", product);
    },

    removeFromCart({ commit }, index) {
      commit("REMOVE_FROM_CART", index);
    }
  },
  SET_SEARCH(state, value) {
  state.search = value;
},
setSearch({ commit }, value) {
  commit("SET_SEARCH", value);
},
filteredProducts: (state) => {
  return state.products.filter(p =>
    p.name.toLowerCase().includes(state.search.toLowerCase())
  );
},
});