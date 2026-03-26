<template>
  <v-container fluid class="grey lighten-4 pa-4">

    <!-- 🔥 Advertisement Banner -->
   <!-- 🔥 Advertisement Slider -->
<v-row>
  <v-col cols="12">
    <v-carousel height="300" hide-delimiters class="mb-4">
      <v-carousel-item
        v-for="i in 3"
        :key="i"
        :src="`https://picsum.photos/1200/300?random=${i}`"
      ></v-carousel-item>
    </v-carousel>
  </v-col>
</v-row>

    <!-- 🛍️ Products Grid -->
    <v-row dense>
      <v-col
        v-for="p in products"
        :key="p.id"
        cols="12"
        sm="6"
        md="3"
      >
        <ProductCard :product="p"/>
      </v-col>
    </v-row>

  </v-container>
</template>

<script>
import ProductCard from "../components/ProductCard.vue";

export default {
  name: "HomePage",

  components: { ProductCard },

  computed: {
    products() {
      return this.$store.getters.products;
    }
  }
};
</script>