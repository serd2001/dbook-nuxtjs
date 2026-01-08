<template>
  <div>
    <v-data-table :headers="header" :items="sale">
      <template #top>
        <v-row no-gutters class="justify-center mt-7">
          <p style="font-size: 2rem">ລາຍງານຂໍ້ມູນຂາຍປື້ມ</p>
          <v-container>
            <v-card height="250" flat>
              <v-card-title>
                <v-row class="justify-center">
                  <p style="font-weight: bold">
                    ເລືອກຂໍ້ມູນຂາຍປື້ມລະຫວ່າງວັນທີ່
                  </p>
                </v-row>
              </v-card-title>
              <v-row class="justify-center ma-2">
                <v-toolbar dense flat class="mt-5">
                  <v-menu offset-y>
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                        class="mr-1"
                        v-model="picker"
                        label="YYYY-MM-DD"
                        color="green"
                        readonly
                      ></v-text-field>
                      <v-btn class="mr-8" icon v-bind="attrs" v-on="on">
                        <v-icon color="#004D40" large>mdi-alarm</v-icon>
                      </v-btn>
                    </template>
                    <v-date-picker
                      v-model="picker"
                      color="#000000"
                    ></v-date-picker>
                  </v-menu>
                  <h3>ຫາ ວັນທີ່</h3>
                </v-toolbar>
                <v-toolbar dense flat class="mt-5">
                  <v-menu offset-y>
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                        label="YYYY-MM-DD"
                        class="mr-1"
                        v-model="picker2"
                        readonly
                      ></v-text-field>
                      <v-btn color="primary" icon v-bind="attrs" v-on="on">
                        <v-icon color="#004D40" large left>mdi-alarm</v-icon>
                      </v-btn>
                    </template>
                    <v-date-picker
                      v-model="picker2"
                      color="#039BE5"
                    ></v-date-picker>
                  </v-menu>
                </v-toolbar>
              </v-row>
              <v-row class="justify-center mt-5">
                <v-btn
                  class="mx-1"
                  @click="search"
                  color="primary"
                  style="font-size: 20px"
                >
                  <v-icon color="white" left>mdi-air-filter</v-icon>ລາຍງານວັນທີ
                </v-btn>
                <v-btn
                  class="mx-1"
                  @click="clearDate"
                  color="primary"
                  style="font-size: 20px"
                >
                  <v-icon color="white" left>mdi-air-filter</v-icon>ລາຍງານທັງໝົດ
                </v-btn>
                <v-btn
                  class="mx-1"
                  color="primary"
                  @click="generateAndPrintBill"
                  style="font-size: 20px"
                >
                  <v-icon color="white" left>mdi-air-filter</v-icon>ພີມລາຍງານ
                </v-btn>
              </v-row>

              <!-- Your existing card content here -->
            </v-card>

            <v-divider></v-divider>
          </v-container>
        </v-row>
      </template>
      <template #[`item.idx`]="{ index }">
        <div>
          {{ index + 1 }}
        </div>
      </template>
    </v-data-table>
    <v-row class="justify-end mt-2">
      <v-col cols="12" md="3">
        <v-row class="black--text font-weight-bold justify-end">
          <label for="">ຕົ້ນທືນລວມ:</label>
          <label class="ml-1 red--text">
            <p v-if="!sale">0</p>
            <p v-else>{{ currency(SumPriceIn) }}</p>
          </label>
          <label for="" class="ml-1">ກີບ</label>
        </v-row>
      </v-col>
      <v-col cols="12" md="3">
        <v-row class="black--text font-weight-bold justify-end">
          <label for="">ຍອດຂາຍລວມ:</label>
          <label class="ml-1 blue--text">
            <p v-if="!sale">0</p>
            <p v-else>{{ currency(SumSale) }}</p>
          </label>
          <label for="" class="ml-1">ກີບ</label>
        </v-row>
      </v-col>
      <v-col cols="12" md="3">
        <v-row class="black--text font-weight-bold justify-end mr-2">
          <label for="">ກຳໄລລວມ:</label>
          <label class="ml-1 green--text">
            <p v-if="!sale">0</p>
            <p v-else>{{ currency(SumIncome) }}</p>
          </label>
          <label for="" class="ml-1">ກີບ</label>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>
      <script>
export default {
  data: () => ({
    picker: new Date().toJSON().slice(0, 10),
    picker2: new Date().toJSON().slice(0, 10),
    header: [
      { text: "ລຳດັບ", class: "black--text font-weight-bold", value: "idx" },
      {
        text: "ວັນທີຂາຍ",
        class: "black--text font-weight-bold",
        value: "date",
      },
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

    sale: [],
  }),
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
    this.getReport();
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
    print() {
      let routeData = "";
      // alert(this.picker2)
      this.getReport();
      if (this.picker && this.picker2) {
        routeData = this.$router.resolve(
          `/Reports/billSale?first_date=${this.picker}&end_date=${this.picker2}`
        );
      } else {
        routeData = this.$router.resolve(`/Reports/billSale`);
      }
      window.open(routeData.href, "_blank");
    },
    clearDate() {
      this.picker = null;
      this.picker2 = null;
      this.getReport();
    },
    search() {
      this.getReport();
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
        .tcenter{
          text-align: center;
          margin-top:20px;
        }
      </style>
    `);
      printWindow.document.write("</head><body >");

      // Add shop information
      printWindow.document.write(`
      <v-row class="tcenter">
  <v-col cols="12">
    <v-row no-gutters class="justify-center mt-5 mx-auto">
      <p style="font-size: 1.2rem">ສາທາລະນະລັດ ປະຊາທິປະໄຕ ປະຊາຊົນລາວ</p>
    </v-row>
    <v-row no-gutters class="justify-center mx-auto">
      <p style="font-size: 1.2rem">
        ສັນຕິພາບ ເອກະລາດ ປະຊາທິປະໄຕ ເອກະພາບ ວັດຖະນາຖາວອນ
      </p>
    </v-row>
    <v-row no-gutters class="justify-center mt-3 mx-auto">
      <p style="font-size: 2rem; text-decoration: bold">ລາຍງານການຂາຍປື້ມ</p>
    </v-row>
    <v-row no-gutters class="justify-center mt-3 mx-auto">
      <v-divider class="black"></v-divider>
      <p style="font-size: 2rem; text-decoration: bold">*****</p>
      <v-divider class="black"></v-divider>
    </v-row>
  </v-col>
</v-row>
<v-row class="tcenter ">
             <h2>ຮ້ານຂາຍປື້ມ ດີບຸກ</h2>
            </v-row>
        <div class="shop-info">
          <div class="shop-details">
      
            <p>ໂທລະສັບ: 020 76878346</p>
            <p>ອີເມວ: dbook123@gmail.com</p>
            <p>ຕັ້ງຢູ່: ບ້ານ ຕານມີໄຊ, ເມືອງ ໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ</p>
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
      