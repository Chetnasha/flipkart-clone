import Vue from "vue";
import VueRouter from "vue-router"; // ✅ correct name

import Home from "../views/Home.vue";
import ProductDetails from "../views/ProductDetails.vue";

Vue.use(VueRouter);

export default new VueRouter({
  mode: "history",
  routes: [
    { path: "/", component: Home },
    {
      path: "/product/:id",
      component: ProductDetails,
      props: true
    }
  ]
});