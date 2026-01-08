<template>
  <v-app dark>
    <div>
      <main>
        <Nuxt />
      </main>
    </div>
  </v-app>
</template>
  
  <script>
import { mapGetters, mapActions } from "vuex";
export default {
  name: "empty",
  data() {
    return {};
  },
};
</script>