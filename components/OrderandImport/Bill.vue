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
              ໃບບິນສັ່ງຊື້ປື້ມ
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
          <p>ໂທລະສັບ: 020 76878346</p>

          <p>ອີເມວ: dbook123@gmail.com</p>
          <p>ຕັ້ງຢູ່: ບ້ານ ດົງໂດກ, ເມືອງ ໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ</p>
        </v-col>
        <v-col cols="6" class="align-end align-content-end">
          <v-row class="justify-end">
            <v-card class="mr-5 elevation-0">
              <p>ບິນເລກທີ່: {{ $route.params.id }}</p>
              <p>ຜູ້ສະໜອງ: {{ order.supply_name }}</p>
              <p>ເບີໂທ: {{ order.phone }}</p>
              <p>ວັນທີ່: {{ $moment(date).format("DD-MM-YYYY") }}</p>
              <!-- <p>ເວລາ: {{ time }}</p> -->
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
            :headers="headers"
            :items="order"
            :items-per-page="100"
            item-key="No"
            sort-by="No"
            class="elevation-0"
            hide-default-footer
          >
            <template #[`item.idx`]="{ index }">
              <div>{{ index + 1 }}</div>
            </template>
          </v-data-table>
          <v-divider class></v-divider>
        </v-card>
      </v-row>
      <v-progress-linear value="100" height="1"></v-progress-linear>
      <v-row class="justify-end mt-2 mr-3">
        <v-col cols="12" md="3">
          <v-row class="black--text justify-end">
            <label for="">ຈຳນວນລວມ:</label>
            <label class="ml-1">
              <p v-if="!order">0</p>
              <p v-else>{{ SumQty }}</p>
            </label>
            <label for="" class="ml-1">ຫົວ</label>
          </v-row>
        </v-col>
      </v-row>
    </v-card>
  </v-app>
</template>
    <script>
export default {
  layout: "billorder",
  data() {
    return {
      headers: [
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
      order: [],
    };
  },
  computed: {
    SumQty() {
      var sum = 0;
      for (let key in this.order) {
        let el = this.order[key];
        sum += el.quantity;
      }
      return sum;
    },
  },
  mounted() {
    this.getReport();
  },
  methods: {
    async getReport() {
      const res = await this.$axios.$get(
        `/getdataorderbyid/${this.$route.params.id}`
      );
      this.order = res.data;
    },
  },
};
</script>