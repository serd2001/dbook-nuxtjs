<template>
  <v-app class="font">
    <v-card class="ma-2 elevation-0">
      <v-row>
        <v-col cols="12">
          <v-row no-gutters class="justify-center mt-5">
            <p style="font-size: 1.2rem">ສາທາລະນະລັດ ປະຊາທິປະໄຕ ປະຊາຊົນລາວ</p>
          </v-row>
          <v-row no-gutters class="justify-center">
            <p style="font-size: 1.2rem">
              ສັນຕິພາບ ເອກະລາດ ປະຊາທິປະໄຕ ເອກະພາບ ວັດຖະນາຖາວອນ
            </p>
          </v-row>
          <v-row no-gutters class="justify-center mt-3">
            <p style="font-size: 2rem; text-decoration: bold">
              ລາຍງານການສັ່ງຊື້ປື້ມ"
            </p>
          </v-row>
          <v-row no-gutters class="justify-center mt-3">
            <v-divider class="black"></v-divider>
            <p style="font-size: 2rem; text-decoration: bold">*****</p>
            <v-divider class="black"></v-divider>
          </v-row>
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col cols="6">
          <p style="font-size: 1.4rem">ຮ້ານຂາຍປື້ມດີບຸກ</p>
          <p>ໂທລະສັບ: 020 92602326</p>

          <p>ອີເມວ: chorlor0087@gmail.com</p>
          <p>ຕັ້ງຢູ່: ບ້ານ ດົງໂດກ, ເມືອງ ໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ</p>
        </v-col>
        <v-col cols="6" class="align-end align-content-end">
          <v-row class="justify-end">
            <v-card class="mr-5 elevation-0" v-if="first_date && end_date">
              <p>ວັນທີ່:{{ $moment(first_date).format("YYYY-MM-DD") }}</p>
              <p>ຫາວັນທີ່:{{ $moment(end_date).format("YYYY-MM-DD") }}</p>
              <!-- <p>ເວລາ:{{ time }}</p> -->
            </v-card>
          </v-row>
        </v-col>
      </v-row>
      <v-row no-gutters class>
        <v-progress-linear value="100" height="1"></v-progress-linear>
      </v-row>
      <v-row no-gutters class>
        <v-card width="100%" class="mt-2 elevation-0">
          <v-data-table
            :headers="header"
            :items="report"
            :items-per-page="100"
            item-key="No"
            sort-by="No"
            class="elevation-0"
            hide-default-footer
          >
            <template #[`item.idx`]="{ index }">
              <div>{{ index + 1 }}</div>
            </template>
            <template #[`item.date`]="{ item }">
              <div>
                {{ $moment(item.date).format("DD-MM-YYYY") }}
              </div>
            </template>
          </v-data-table>
          <v-divider class></v-divider>
        </v-card>
      </v-row>
    </v-card>
  </v-app>
</template>
    <script>
export default {
  name: "billorder",
  layout: "order",
  data() {
    return {
      header: [
        { text: "ລຳດັບ", class: "black--text font-weight-bold", value: "idx" },
        {
          text: "ວັນທີ່ສັ່ງຊື້",
          class: "black--text font-weight-bold",
          value: "date",
        },
        {
          text: "ລາຍການສັ່ງຊື້ປື້ມ",
          class: "black--text font-weight-bold",
          value: "book_name",
        },

        {
          text: "ຈໍານວນ",
          class: "black--text font-weight-bold",
          value: "quantity",
        },

        // { text: "ລາຄາລວມ", class: "black--text font-weight-bold", value: "sum" },
        {
          text: "ຜູ້ສະໜອງ",
          class: "black--text font-weight-bold",
          value: "supply_name",
        },

        {
          text: "ສະຖານະ",
          class: "black--text font-weight-bold",
          value: "status",
        },
      ],

      report: [],
      first_date: "",
      end_date: "",
    };
  },
  computed: {
    SumQty() {
      var sum = 0;
      for (let key in this.report) {
        let el = this.report[key];
        sum += el.quantity;
      }
      return sum;
    },
  },
  mounted() {
    this.getData();
  },
  created() {
    this.end_date = this.$route.query.end_date;
    this.first_date = this.$route.query.first_date;
  },
  methods: {
    async getReport() {
      const res = await this.$axios.$get("/getorderbydate", {
        params: {
          first_date: this.picker,
          second_date: this.picker2,
        },
      });
      this.report = res.data;
    },
  },
};
</script>