<template>
  <div>
    <v-data-table :headers="header" :items="report">
      <template #top>
        <v-row no-gutters class="justify-center mt-7">
          <p style="font-size: 2rem">ລາຍງານຂໍ້ມູນສັ່ງຊື້ປື້ມ</p>
          <v-container>
            <v-card height="250" flat>
              <v-card-title>
                <v-row class="justify-center">
                  <p style="font-weight: bold">
                    ເລືອກຂໍ້ມູນສັ່ງຊື້ປື້ມລະຫວ່າງວັນທີ່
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
          <label for="">ຈໍານວນລວມ:</label>
          <label class="ml-1">
            <p v-if="!report">0</p>
            <p v-else>{{ SumQty }}</p>
          </label>
          <label for="" class="ml-1">ຫົວ</label>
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
  }),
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
    this.getReport();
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
    print() {
      let routeData = "";
      // alert(this.picker2)
      this.getReport();
      if (this.picker && this.picker2) {
        routeData = this.$router.resolve(
          `/Reports/billImport ?first_date=${this.picker}&end_date=${this.picker2}`
        );
      } else {
        routeData = this.$router.resolve(`/Reports/billImport`);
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
      <p style="font-size: 2rem; text-decoration: bold">ລາຍງານການສັ່ງຊື້ປື້ມ</p>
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
             <h2>ຈໍານວນລວມ: ${this.currency(this.SumQty)} ຫົວ</h2>
          </div>`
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
  