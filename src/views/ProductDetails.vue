<template>
  <v-container v-if="product">
    <v-row>
      <v-col cols="12" md="6">
        <v-img :src="product.image" height="300"></v-img>
      </v-col>

      <v-col cols="12" md="6">
        <h1>{{ product.name }}</h1>
        <h2>₹ {{ product.price }}</h2>
      </v-col>
    </v-row>
  </v-container>
</template>


 <script>
export default {
  props: ["id"],

  computed: {
    product() {
      return this.$store.getters.productById(this.id);
    }
  },

  mounted() {
    console.log("ID from route:", this.id);
  }
};
</script>
