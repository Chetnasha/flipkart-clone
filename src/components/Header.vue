<template>
  <v-app-bar app color="#2874f0" dark flat>
    
    <!-- Logo -->
    <v-toolbar-title class="font-weight-bold">
      Flipkart
    </v-toolbar-title>

    <!-- Search -->
    <v-text-field
  flat
  solo-inverted
  hide-details
  prepend-inner-icon="mdi-magnify"
  label="Search for products, brands and more"
  class="mx-5 white"
  v-model="search"
  @input="updateSearch"
   ></v-text-field>

    <!-- Buttons -->
    <v-btn text class="white--text">Login</v-btn>
    <v-btn text class="white--text">More</v-btn>

    <!-- 🛒 Cart with Count -->
    <v-btn text class="white--text">
      Cart ({{ cartCount }})
    </v-btn>

  </v-app-bar>
</template>

<script>
export default {
  name: "AppHeader",

  computed: {
    cartCount() {
      return this.$store.getters.cartCount;
    },

    search: {
      get() {
        return this.$store.state.search;
      },
      set(value) {
        this.$store.dispatch("setSearch", value);
      }
    }
  },

  methods: {
    updateSearch(value) {
      this.$store.dispatch("setSearch", value);
    }
  }
};
</script>
<style scoped>
.v-toolbar-title {
  cursor: pointer;
}
</style>