<template>
  <div>
    <!-- <h1>ຍີນດີຕ້ອນຮັບສູ່ ຮ້ານຂາຍໝູ ທ້າວຈໍລໍ່</h1> -->
    <div class="d-flex justify-center mb-2 px-1 mt-5 x">
      <v-card
        v-ripple="{ class: `green--text` }"
        elevation="2"
        class="card"
        style="background: linear-gradient(to right, #1b5e20, #8200e6)"
      >
        <div class="d-flex">
          <v-icon color="white" size="40">mdi-book</v-icon>
          <v-divider vertical class></v-divider>
          <div class="pa-2 white--text">
            <h3 style="color: #e0f7fa">ຈໍານວນປື້ມທັງໝົດໃນຮ້ານ</h3>
            <span> 45 ຫົວ</span>
          </div>
        </div>
      </v-card>
      <v-card
        v-ripple="{ class: `green--text` }"
        elevation="2"
        class="card"
        style="background: linear-gradient(to right, #1b5e20, #8200e6)"
      >
        <div class="d-flex">
          <v-icon color="white" size="40">mdi-medical-bag</v-icon>
          <v-divider vertical class></v-divider>
          <div class="pa-2 white--text">
            <h3 style="color: #e0f7fa">ຍອດຂາຍລວມທັງໝົດ</h3>
            <span> {{ currency(SumSale) }} ກິບ</span>
          </div>
        </div>
      </v-card>
      <v-spacer></v-spacer>
      <v-card
        v-ripple="{ class: `green--text` }"
        elevation="2"
        class="card"
        style="background: linear-gradient(120deg, hsl(123, 82%, 4%), #2d07ed)"
      >
        <div class="d-flex">
          <v-icon color="white" size="40">mdi-table-arrow-left</v-icon>
          <v-divider vertical class></v-divider>
          <div class="pa-2 white--text">
            <h3 style="color: #fbe9e7">ຈໍານວນສັ່ງຊື້ປື້ມທັງໝົດ</h3>
            <span>{{ currency(Sumorder) }} ຫົວ</span>
          </div>
        </div>
      </v-card>
      <v-spacer></v-spacer>
      <v-card
        v-if="
          $cookies.get('status') == 'Admin' || $cookies.get('status') == 'admin'
        "
        v-ripple="{ class: `green--text` }"
        elevation="2"
        class="card"
        style="background: linear-gradient(120deg, #2302a3, #ea0643)"
      >
        <div class="d-flex">
          <v-icon color="white" size="40">mdi-tshirt-crew</v-icon>
          <v-divider vertical class></v-divider>
          <div class="pa-2 white--text">
            <h3 style="color: #f3e5f5">ຍອດນໍາປື້ມເຂົ້າທັງໝົດ</h3>
            <span> {{ currency(SumPrice) }} ກີບ</span>
          </div>
        </div>
      </v-card>
      <v-spacer></v-spacer>
      <v-card
        v-if="
          $cookies.get('status') == 'Admin' || $cookies.get('status') == 'admin'
        "
        v-ripple="{ class: `green--text` }"
        elevation="2"
        class="card"
        style="background: linear-gradient(to right, #025610, #8a037b)"
      >
        <div class="d-flex">
          <v-icon color="white" size="40">mdi-account-tie</v-icon>
          <v-divider vertical class></v-divider>
          <div class="pa-2 white--text">
            <h3>ພະນັກງານ</h3>
            <span> 4 ຄົນ</span>
          </div>
        </div>
      </v-card>
      <v-spacer></v-spacer>
    </div>
    <!-- <v-row class="mt-5">
      <v-col col="6" v-for="(image, i) in picture" :key="i">
        <v-hover v-slot="{ hover }">
          <v-card flat :elevation="hover ? 10 : 0">
            <v-img :src="image"></v-img>
          </v-card>
        </v-hover>
      </v-col>
    </v-row> -->
    <!-- <v-btn @click="a">ok</v-btn> -->
  </div>
</template>

<script>
export default {
  name: "IndexPage",
  data: () => ({
    picture: ["/pig1.jpg", "/pig2.jpg"],
    sale: [],
    report: [],
    reports: [],
    employee: [],
    imports: [],
    item: [],
    books: [],
  }),
  computed: {
    Sumbook() {
      let sum = 0;
      if (this.books && this.books.length > 0) {
        for (let i = 0; i < this.books.length; i++) {
          sum += this.books[i].quantity;
        }
      }
      return sum;
    },
    SumSale() {
      var sum = 0;
      for (let key in this.sale) {
        let el = this.sale[key];
        sum += parseInt(el.sale_price) * parseInt(el.qty);
      }
      return sum;
    },
    Sumorder() {
      var sum = 0;
      for (let key in this.reports) {
        let el = this.reports[key];
        sum += el.quantity;
      }
      return sum;
    },
    SumQtyEmployee() {
      var sum = 0;
      for (let key in this.employee) {
        let el = this.employee[key];
        sum = sum + parseInt(el.qty) * parseInt(el.price);
        sum++;
      }
      return sum;
    },
    SumPrice() {
      var sum = 0;
      for (let key in this.report) {
        let el = this.report[key];
        if (el.price == null || el.price === undefined) {
          el.price = 0;
        }
        if (el.qty == null || el.qty === undefined) {
          el.qty = 0;
        }
        sum += parseInt(el.price) * parseInt(el.qty);
      }
      return sum;
    },
  },
  mounted() {
    this.getReport();
    this.getReportorder();
    this.getEmployee();
    this.getReportimport();
    this.getbook();
  },
  methods: {
    async getbook() {
      var res = await this.$axios.get("/book");
      this.books = res.data.data; // populate the books array with book objects
    },
    async getReport() {
      const res = await this.$axios.$get("/salesreport");
      this.sale = res.data;
    },
    async getReportorder() {
      const res = await this.$axios.$get("/getorderbydate");
      this.reports = res.data;
    },
    async getEmployee() {
      const res = await this.$axios.$get("/employees");
      this.employee = res.data;
    },
    async getReportimport() {
      const res = await this.$axios.$get("/imported");
      this.report = res.data;
    },
  },
};
</script>
<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Lao&display=swap");
* {
  font-family: "Noto Sans Lao" !important;
}
</style>
<style scoped>
.card {
  max-width: 100%;
  width: 100%;
  min-width: 240px;
  margin: 7px 2px;
  padding: 5px 3px;
}
.x {
  width: auto;
  flex-wrap: nowrap;
  display: inline-flex;
  overflow-y: hidden;
}
</style>
