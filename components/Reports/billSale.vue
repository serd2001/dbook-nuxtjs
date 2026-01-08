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
              ລາຍງານການຂາຍປື້ມ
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

          <p>ອີເມວ: dbook123@gmail.com</p>
          <p>ຕັ້ງຢູ່: ບ້ານ ດົງໂດກ, ເມືອງ ໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ</p>
        </v-col>
        <v-col cols="6" class="align-end align-content-end">
          <v-row class="justify-end">
            <v-card class="mr-5 elevation-0" v-if="first_date && end_date">
              <!-- <p>ບິນເລກທີ່:{{ $route.params.id }}</p> -->
              <p>ວັນທີ່:{{ $moment(first_date).format("DD-MM-YYYY") }}</p>
              <p>ຫາວັນທີ່:{{ $moment(end_date).format("DD-MM-YYYY") }}</p>
              <!-- <p>ເວລາ:{{ time }}</p> -->
            </v-card>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="ml-10"
        ><v-btn color="green white--text" @click="generateAndPrintBill"
          ><v-icon left>mdi-printer</v-icon>Print</v-btn
        ></v-row
      >
      <v-row no-gutters class="mt-5">
        <v-progress-linear value="100" height="1"></v-progress-linear>
      </v-row>
      <v-row no-gutters class>
        <v-card width="100%" class="mt-2 elevation-0">
          <v-data-table
            :headers="header"
            :items="sale"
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
      <v-row class="justify-end mt-2">
        <v-col cols="12" md="3">
          <v-row class="black--text justify-end">
            <label for="">ຕົ້ນທືນລວມ:</label>
            <label class="ml-1">
              <p v-if="!sale">0</p>
              <p v-else>{{ currency(SumPriceIn) }}</p>
            </label>
            <label for="" class="ml-1">ກີບ</label>
          </v-row>
        </v-col>
        <v-col cols="12" md="3">
          <v-row class="black--text justify-end">
            <label for="">ຍອດຂາຍລວມ:</label>
            <label class="ml-1">
              <p v-if="!sale">0</p>
              <p v-else>{{ currency(SumSale) }}</p>
            </label>
            <label for="" class="ml-1">ກີບ</label>
          </v-row>
        </v-col>
        <v-col cols="12" md="3">
          <v-row class="black--text justify-end mr-2">
            <label for="">ກຳໄລລວມ:</label>
            <label class="ml-1">
              <p v-if="!sale">0</p>
              <p v-else>{{ currency(SumIncome) }}</p>
            </label>
            <label for="" class="ml-1">ກີບ</label>
          </v-row>
        </v-col>
      </v-row>
    </v-card>
  </v-app>
</template>
  <script>
export default {
  name: "billReportSale",
  layout: "registerLayout",
  data() {
    return {
      header: [
        { text: "ລຳດັບ", class: "black--text font-weight-bold", value: "idx" },

        {
          text: "ຊື່ປື້ມ",
          class: "black--text font-weight-bold",
          value: "book_name",
        },
        {
          text: "ຈໍານວນ",
          class: "black--text font-weight-bold",
          value: "qty",
        },

        {
          text: "ລາຄາຊື້",
          class: "black--text font-weight-bold",
          value: "order_price",
        },
        {
          text: "ລາຄາຂາຍ",
          class: "black--text font-weight-bold",
          value: "sale_price",
        },
        {
          text: "ວັນທີ",
          class: "black--text font-weight-bold",
          value: "date",
        },
        {
          text: "ລວມ",
          class: "black--text font-weight-bold",
          value: "total",
        },
        {
          text: "ກໍາໄລ",
          class: "black--text font-weight-bold",
          value: "income",
        },
      ],
      first_date: "",
      end_date: "",
      sale: [],
    };
  },
  computed: {
    SumPriceIn() {
      var sum = 0;
      for (let key in this.sale) {
        let el = this.sale[key];
        if (
          el.order_price == "" ||
          el.order_price == null ||
          el.order_price == undefined
        ) {
          el.order_price = 0;
        }
        if (el.qty == "" || el.qty == null || el.qty == undefined) {
          el.qty = 0;
        }
        sum += parseInt(el.order_price) * parseInt(el.qty);
      }
      return sum;
    },
    SumSale() {
      var sum = 0;
      for (let key in this.sale) {
        let el = this.sale[key];
        if (
          el.sale_price == null || // Check for null
          el.sale_price === undefined // Check for undefined
        ) {
          el.sale_price = 0;
        }
        if (
          el.qty == null || // Check for null
          el.qty === undefined // Check for undefined
        ) {
          el.qty = 0;
        }
        sum += parseInt(el.sale_price) * parseInt(el.qty);
      }
      return sum;
    },
    SumIncome() {
      var sum = 0;
      sum = parseInt(this.SumSale) - parseInt(this.SumPriceIn);
      return sum;
    },
  },
  mounted() {
    // this.time=new Date().toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, '$1', '')
    this.getReport();
  },
  created() {
    this.end_date = this.$route.query.end_date;
    this.first_date = this.$route.query.first_date;
  },
  methods: {
    async getReport() {
      const res = await this.$axios.$get("/salesreport", {
        params: {
          first_date: this.picker,
          second_date: this.picker2,
        },
      });
      this.sale = res.data;
    },
    generateAndPrintBill(callback) {
      const table = document.querySelector(".v-data-table__wrapper table");
      const clonedTable = table.cloneNode(true);

      const headers = clonedTable.querySelectorAll("thead th");
      const actionsIndex = Array.from(headers).findIndex(
        (header) => header.textContent.trim() === "ຮູບ"
      );
      if (actionsIndex !== -1) {
        headers[actionsIndex].remove();
        const rows = clonedTable.querySelectorAll("tbody tr");
        rows.forEach((row) => row.children[actionsIndex].remove());
      }

      const printWindow = window.open("", "", "height=500,width=800");
      // printWindow.document.write('<html><head><title></title>')
      printWindow.document.write(`
      <style>
      @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Lao&display=swap');
*{
  font-family: 'Noto Sans Lao'!important
}
        table {
          border-collapse: collapse;
          margin: 0 auto;
          font-family: 'Noto Sans Lao Looped', serif;
          width: 100%;
        }
        td, th {
          border: 1px solid black;
          padding: 0.5rem;
        }
        .logo {
          width: 80px;
          height: auto;
          margin-right: 10px;
        }
        .shop-info {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
        }
        .shop-details {
          margin-top: 10px;
        }
        .bill-date {
          margin-bottom: 10px;
        }
        .total-price {
          font-weight: bold;
          text-align: end

        }
      </style>
    `);
      printWindow.document.write("</head><body >");

      // Add shop information
      printWindow.document.write(`
        <div class="shop-info">
          <div class="shop-details">
             <h2>ຮ້ານຂາຍໝູ ທ້າວຈໍລໍ່</h2>
            <p>ໂທລະສັບ: 020 92602326</p>
            <p>ອີເມວ: chorlor0087@gmail.com</p>
            <p>ຕັ້ງຢູ່: ບ້ານ ນາແຄ, ເມືອງ ໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ</p>
            <p class="bill-date">ວັນທີ: ${this.$moment(this.imp_date).format(
              "DD-MM-YYYY"
            )}</p>
          </div>
        </div>
    `);
      // Add bill date
      printWindow.document.write();
      // printWindow.document.write(
      //   `<p class="bill-date">ພະນັກງານຂາຍ: ${
      //     this.getSale.employeeName}</p>`
      // )

      // Add table
      printWindow.document.write(clonedTable.outerHTML);

      // Add total price
      printWindow.document.write(
        `
          <div class="total-price">
             <h2>ຕົ້ນທືນລວມ: ${this.currency(this.SumPriceIn)} ກີບ</h2>
          </div>
          <div class="total-price">
             <h2>ຍອດຂາຍລວມ: ${this.currency(this.SumSale)} ກີບ</h2>
          </div>
          <div class="total-price">
             <h2>ກຳໄລລວມ: ${this.currency(this.SumIncome)} ກີບ</h2>
          </div>
        `
      );

      printWindow.document.write("</body></html>");
      printWindow.document.close();
      printWindow.print();

      // Clear the value after printing is complete
      setTimeout(() => {
        this.value = "";
      }, 1000); // Wait for 1 second before clearing the value

      if (typeof callback === "function") {
        callback();
      }
    },
  },
};
</script>
<style scoped>
/* @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Lao&display=swap');
*{
  font-family: 'Noto Sans Lao'!important
} */
</style>