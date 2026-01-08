<template>
  <v-app>
    <NavigatorHeader />
    <v-main>
      <v-container>
        <Nuxt />
      </v-container>
    </v-main>
  </v-app>
</template>
<script>
export default {
  name: "DefaultLayout",
  data() {
    return {
      clipped: false,
      drawer: false,
      fixed: false,
      items: [
        {
          icon: "mdi-apps",
          title: "Welcome",
          to: "/",
        },
        {
          icon: "mdi-chart-bubble",
          title: "Inspire",
          to: "/inspire",
        },
      ],
      miniVariant: false,
      right: true,
      rightDrawer: false,
      title: "Vuetify.js",
    };
  },
};
</script>
C'Chia Nyiachar
<style>
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Lao&display=swap");
* {
  font-family: "Noto Sans Lao" !important;
}
</style>