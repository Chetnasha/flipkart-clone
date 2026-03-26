<template>
  <v-card class="pa-2 product-card" elevation="2" @click="go">
    
    <!-- Product Image -->
    <v-img :src="product.image" height="180" contain></v-img>

    <!-- Product Name -->
    <v-card-title class="text-subtitle-2 font-weight-medium">
      {{ product.name }}
    </v-card-title>

    <!-- Price -->
    <v-card-subtitle class="green--text font-weight-bold">
      ₹ {{ product.price }}
    </v-card-subtitle>

    <!-- ✅ Add to Cart Button -->
    <v-card-actions class="d-flex flex-column pa-2">

  <!-- ADD TO CART -->
  <v-btn
    color="orange"
    dark
    block
    class="mb-2"
    @click.stop="addToCart"
  >
    ADD TO CART
  </v-btn>

  <!-- BUY NOW -->
  <v-btn
    color="green"
    dark
    block
    @click.stop="buyNow"
  >
    BUY NOW
  </v-btn>

</v-card-actions>
  </v-card>
</template>

<script>
export default {
  name: "ProductCard",

  props: ["product"],

  methods: {
    go() {
      this.$router.push(`/product/${this.product.id}`);
    },

    addToCart() {
      this.$store.dispatch("addToCart", this.product);
      console.log("Added to cart:", this.product);
    }
  }
};
</script>

<style scoped>
.product-card {
  cursor: pointer;
  transition: 0.3s;
}

.product-card:hover {
  transform: scale(1.03);
}
</style>