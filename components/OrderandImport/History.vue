<template>
  <div>
    <h1 class="mt-10">ປະຫວັດການສັ່ງຊື້ປື້ມ</h1>
    <v-divider></v-divider>
    <v-data-table :headers="header" :items="getOrder" class="mt-5">
      <template #[`item.idx`]="{ index }">
        {{ index + 1 }}
      </template>
      <template #[`item.details`]>
        <div>
          <v-btn icon>
            <v-icon>mdi-eye</v-icon>
          </v-btn>
        </div>
      </template>
    </v-data-table>
    <v-btn @click="$router.back()" class="mt-5 text-h5" elevation="0"
      ><v-icon>mdi-arrow-left</v-icon>ກັບ</v-btn
    >
  </div>
</template>
  <script>
export default {
  data: () => ({
    header: [
      {
        text: "ລຳດັບ",
        class: "font-weight-bold red white--text",
        value: "idx",
      },
      {
        text: "ວັນທີ່ສັ່ງຊື້",
        class: "font-weight-bold red white--text",
        value: "date",
      },
      {
        text: "ລາຍການສັ່ງຊື້ປື້ມ",
        class: "font-weight-bold red white--text",
        value: "book_name",
      },
      {
        text: "ຈໍານວນ",
        class: "font-weight-bold red white--text",
        value: "quantity",
      },
      {
        text: "ຜູ້ສະໜອງ",
        class: "font-weight-bold red white--text",
        value: "supply_name",
      },
      {
        text: "ສະຖານະ",
        class: "font-weight-bold red white--text",
        value: "status",
      },
    ],
    getOrder: [],
  }),
  computed: {},
  mounted() {
    this.getReport();
  },
  methods: {
    async getReport() {
      const res = await this.$axios.$get("/getorderbydate");
      this.getOrder = res.data;
    },
  },
};
</script>
  