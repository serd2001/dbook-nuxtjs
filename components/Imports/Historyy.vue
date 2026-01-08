<template>
  <div>
    <h1 class="mt-10">ປະຫວັດການນໍາປື້ມເຂົ້າ</h1>
    <v-divider></v-divider>
    <v-data-table :headers="header" :items="report" class="mt-5">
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
        text: "ວັນທີ່ນໍາປື້ມເຂົ້າ",
        class: "font-weight-bold red white--text",
        value: "date",
      },
      {
        text: "ລາຍການນໍາປື້ມເຂົ້າ",
        class: "font-weight-bold red white--text",
        value: "book_name",
      },
      {
        text: "ຈໍານວນ",
        class: "font-weight-bold red white--text",
        value: "qty",
      },
      {
        text: "ລາຄາຊື້",
        class: "font-weight-bold red white--text",
        value: "price",
      },
      {
        text: "ຜູ້ນໍາປື້ມເຂົ້າ",
        class: "font-weight-bold red white--text",
        value: "emp_name",
      },
      // { text: "ລາຄາລວມ", class: "black--text font-weight-bold", value: "sum" },

      {
        text: "ລວມ",
        class: "font-weight-bold red white--text",
        value: "total",
      },
    ],

    report: [],
  }),
  computed: {},
  mounted() {
    this.getReport();
  },
  methods: {
    async getReport() {
      const res = await this.$axios.$get("/imported");

      this.report = res.data;
    },
  },
};
</script>

