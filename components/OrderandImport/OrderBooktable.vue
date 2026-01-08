<template>
  <div>
    <v-card flat>
      <v-card-title>
        <v-row class="mt-5 mr-5">
          <v-col cols="3"> <h1>ສັ່ງຊື້ປື້ມ</h1></v-col>
          <v-col cols="9">
            <v-row class="justify-end text-h6 d-flex">
              <v-btn
                class="blue--text"
                elevation="0"
                to="/OrderandImPorts/history"
                ><v-icon>mdi-history</v-icon> ປະຫວັດ</v-btn
              >
            </v-row>
          </v-col>
        </v-row>
      </v-card-title>
      <v-card-text class="mt-10">
        <v-stepper v-model="e1" class="elevation-0 grey lighten-5">
          <v-stepper-header>
            <template v-for="n in steps">
              <v-stepper-step
                dense
                flat
                :key="`${n}-step`"
                :complete="e1 > n"
                :step="n"
                editable
              >
                <h2 v-if="n == 1">ເລືອກລາຍການປື້ມ</h2>
                <h2 v-if="n == 2">ຢືນຢັນລາຍການປື້ມ</h2>
              </v-stepper-step>
              <v-divider v-if="n !== steps" :key="n"></v-divider>
            </template>
            <v-spacer></v-spacer>
          </v-stepper-header>
          <v-stepper-items>
            <v-stepper-content
              v-for="n in steps"
              :key="`${n}-content`"
              :step="n"
            >
              <!-- ____________________________111______________________________ -->
              <v-card
                v-if="n == 1 || e1 == 1"
                class="grey lighten-5 elevation-2 ma-0"
              >
                <div>
                  <v-data-table :headers="header" :items="item">
                    <template #top>
                      <v-toolbar flat>
                        <v-toolbar-title>ລາຍການປື້ມ</v-toolbar-title>
                        <v-divider class="mx-4" inset vertical></v-divider>
                        <v-spacer></v-spacer>
                        <v-text-field
                          append-icon="mdi-magnify"
                          label="ຄົ້ນຫາ"
                          outlined
                          dense
                          single-line
                          hide-details
                        ></v-text-field>
                        <v-spacer></v-spacer>
                      </v-toolbar>
                      <v-divider></v-divider>
                    </template>
                    <template #[`item.idx`]="{ index }">
                      {{ index + 1 }}
                    </template>
                    <template #[`item.action`]="{ item }">
                      <v-btn
                        icon
                        @click="addItem(item)"
                        :class="item.check ? 'green' : 'orange'"
                      >
                        <v-icon>{{
                          item.check ? "mdi-check" : "mdi-plus"
                        }}</v-icon>
                      </v-btn>
                    </template>
                    <!-- to category -->
                    <template #[`item.category_name`]="{ item }">
                      <div>{{ item.category.name }}</div>
                    </template>
                    <!-- end -->
                  </v-data-table>
                </div>
              </v-card>
              <!-- _______________222______________________ -->
              <v-card v-if="n == 2" class="elevation-0 ma-0">
                <!--start v-data table -->
                <v-data-table :headers="confirmHeader" :items="orderList">
                  <template #top>
                    <div>
                      <v-toolbar flat>
                        <v-toolbar-title>ລາຍການສັ່ງຊື້ປື້ມ </v-toolbar-title>
                        <v-divider class="mx-4" inset vertical></v-divider>
                        <v-spacer></v-spacer>
                        <v-text-field
                          readonly
                          prepend-icon="mdi-account"
                          v-model="supplieritem.name"
                          @click:prepend="dialogSuplier = true"
                          label="ຜູ້ສະໜອງ"
                          single-line
                          hide-details
                        ></v-text-field>
                        <v-spacer></v-spacer>
                      </v-toolbar>
                    </div>
                  </template>
                  <!-- same v-datatable -->
                  <template #item="{ item, index }">
                    <tr v-ripple="{ class: `white--text` }">
                      <td>{{ index + 1 }}</td>
                      <td>{{ item.name }}</td>
                      <td>{{ item.cate_name }}</td>

                      <td>
                        <v-text-field
                          class="mt-5 tcenter"
                          filled
                          dense
                          rounded
                          prepend-inner-icon="mdi-minus"
                          append-icon="mdi-plus"
                          autofocus
                          v-model="item.qty"
                          @click:append="add(item)"
                          @click:prepend-inner="minus(item)"
                          @keypress="inputQty($event.item)"
                          @keyup="zeroQty(item)"
                          v-ripple="{ class: `white--text` }"
                        >
                          <template slot="append">
                            <v-btn
                              @click="add(item)"
                              style="margin-top: -7px; margin-right: -20px"
                              color="green"
                              icon
                            >
                              <v-icon large>mdi-plus</v-icon>
                            </v-btn>
                          </template>
                          <template slot="prepend-inner">
                            <v-btn
                              @click="minus(item)"
                              style="margin-top: -7px; margin-left: -20px"
                              color="green"
                              icon
                            >
                              <v-icon large>mdi-minus</v-icon>
                            </v-btn>
                          </template>
                        </v-text-field>
                      </td>
                      <td>
                        <v-row>
                          <v-icon color="red" large @click="deleteItem(item)"
                            >mdi-delete</v-icon
                          >
                        </v-row>
                      </td>
                    </tr>
                  </template>
                  <!-- end v-datatable -->
                  <template #footer>
                    <v-row class="ma-5" align="center" justify="center">
                      <v-spacer></v-spacer>
                      <v-btn
                        style="font-size: 16px; font-weight: bold; color: white"
                        color="red accent-2"
                        rounded
                        class="mt-2 mr-7 mb-5"
                      >
                        <v-icon left>mdi-close-circle</v-icon>ຍົກເລິກ
                      </v-btn>

                      <v-btn
                        style="font-size: 16px; font-weight: bold; color: white"
                        color="primary accent-4"
                        rounded
                        @click="save"
                        class="mt-2 mr-5 mb-5"
                        :disabled="emty"
                      >
                        <v-icon left>mdi-check-circle</v-icon>ຢຶນຢັນສັ່ງຊື້ປື້ມ
                      </v-btn>
                    </v-row>
                  </template>
                </v-data-table>
                <!--end v-data table -->
              </v-card>
            </v-stepper-content>
          </v-stepper-items>
        </v-stepper>
      </v-card-text>
    </v-card>
    <!-- dialogDelete -->
    <v-dialog v-model="dialogDelete" max-width="500px">
      <v-card>
        <v-card-title
          style="font-size: 25px; font-weight: bold; font-family: NotoSansLao"
        >
          ທ່ານຕ້ອງການລຶບຂໍ້ມູນລາຍການນີ້ບໍ...?
        </v-card-title>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            @click="dialogDelete = false"
            color="error"
            text
            style="font-size: 20px; font-family: NotoSansLao"
            >ຍົກເລິກ</v-btn
          >
          <v-btn
            @click="deleteItemConfirm"
            color="primary"
            text
            style="font-size: 20px; font-family: NotoSansLao"
            >ຢຶນຢັນລຶບ</v-btn
          >
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- start dialogSupplier -->
    <v-dialog v-model="dialogSuplier" max-width="700px">
      <v-card class="ma-2">
        <v-data-table
          :headers="headersSuplier"
          :items="supplier"
          item-key="idx"
          sort-by="name"
          class="elevation-2 table"
        >
          <template #top>
            <v-toolbar flat>
              <v-toolbar-title>ຂໍ້ມູນຜູ້ສະໜອງ</v-toolbar-title>
              <v-divider class="mx-4" inset vertical></v-divider>
              <v-spacer></v-spacer>
              <v-text-field
                append-icon="mdi-magnify"
                label="Search"
                single-line
                hide-details
              ></v-text-field>
              <v-spacer></v-spacer>
            </v-toolbar>
            <v-divider></v-divider>
          </template>
          <template #item="{ item, index }">
            <tr v-ripple="{ class: `white--text` }">
              <td>
                <v-row class="justify-center">
                  <v-icon
                    class="mr-2"
                    color="success"
                    @click="ChoiceSuplier(item)"
                    >mdi-account-check</v-icon
                  >
                </v-row>
              </td>
              <td>{{ index + 1 }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.email }}</td>
              <td>{{ item.phone }}</td>
              <td>{{ item.address }}</td>
            </tr>
          </template>
        </v-data-table>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text>OK</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- end dialogSupplier -->
  </div>
</template>
<script>
export default {
  data: () => ({
    e1: 1,
    steps: 2,
    pId: "",
    header: [
      { text: "ລຳດັບ", class: "black--text font-weight-bold", value: "idx" },
      {
        text: "ຊື່ປື້ມ",
        class: "black--text font-weight-bold",
        value: "name",
      },
      {
        text: "ປະເພດປື້ມ",
        class: "black--text font-weight-bold",
        value: "category_name",
      },
      {
        text: "ຈໍານວນ",
        class: "black--text font-weight-bold",
        value: "quantity",
      },

      { text: "ເລືອກ", class: "black--text font-weight-bold", value: "action" },
    ],
    item: [],
    orderList: [],
    confirmHeader: [
      { text: "ລຳດັບ", class: "black--text font-weight-bold", value: "idx" },
      {
        text: "ຊື່ປື້ມ",
        class: "black--text font-weight-bold",
        value: "name",
      },
      {
        text: "ປະເພດປື້ມ",
        class: "black--text font-weight-bold",
        value: "cate_name",
      },
      { text: "ຈຳນວນ", class: "black--text font-weight-bold", value: "qty" },
      { text: "", class: "black--text font-weight-bold", value: "action" },
    ],
    headersSuplier: [
      { text: "", class: "black--text font-weight-bold", value: "chioce" },
      { text: "ລຳດັບ", class: "black--text font-weight-bold", value: "idx" },
      {
        text: "ຊື່",
        class: "black--text font-weight-bold",
        value: "name",
      },
      { text: "ອີເມວ", class: "black--text font-weight-bold", value: "email" },
      { text: "ເບີໂທ", class: "black--text font-weight-bold", value: "phone" },
      {
        text: "ທີ່ຢູ່",
        class: "black--text font-weight-bold",
        value: "address",
      },
      { text: "", class: "black--text font-weight-bold", value: "action" },
    ],
    dialog: false,
    dialogDelete: false,
    dialogSuplier: false,
    form: {},
    item: [],
    supplieritem: {},
    supplier: [],
    order: {
      emp_id: "",
      sup_id: "",
      detail: [],
    },
  }),
  computed: {
    // don't data can't save
    emty() {
      if (
        this.orderList == [] ||
        this.orderList.length < 1 ||
        !this.supplieritem.id
      )
        return true;
      return false;
    },
    // pig() {
    //   //  return this.$store.state.Admin.pig.pigs;
    // },
  },
  mounted() {
    this.getsupply();
    this.getbook();
    // this.$store.dispatch("Admin/pig");
  },
  methods: {
    ChoiceSuplier(item) {
      this.supplieritem = item;
      this.dialogSuplier = false;
    },
    async getsupply() {
      var res = await this.$axios.get("/supplies");
      this.supplier = res.data;
    },
    async getbook() {
      var res = await this.$axios.get("/bookk");
      this.item = res.data.data;
      // this.item.forEach((item) => {
      //   item.check = "green";
      // });
    },
    //
    async save() {
      this.order.emp_id = this.$cookies.get("id"); //get id who login
      this.order.sup_id = this.supplieritem.id;
      this.order.detail = [];
      for (let i in this.orderList) {
        let el = this.orderList[i];
        let obj = {
          book_id: el.id,
          quantity: el.qty,
        };
        this.order.detail.push(obj);
      }
      let order_id = await this.$axios
        .post("/order-detail", this.order)
        .then((res) => {
          return res.data?.data?.id;
        });
      alert("ສັ່ງຊື້ສໍາເລັດແລ້ວ");
      const routeData = this.$router.resolve(
        `/OrderandImPorts/billorder/${order_id}`
      );

      window.open(routeData.href, "_blank");
      //this.clear();
      // reset
      this.order = {
        emp_id: "",
        sup_id: "",
        detail: [],
      };
      // check icon
      for (let i in this.item) {
        let dl = this.item[i];
        dl.check = false;
      }
      this.supplieritem = {};
      this.e1 = 1; // back form select book
    },
    addItem(item) {
      item.check = true;
      const existingItem = this.orderList.find((el) => el.id === item.id);
      if (existingItem) {
        existingItem.qty += 1; // Item already exists, update the quantity
      } else {
        const mater = {
          id: item.id,
          name: item.name,
          cate_name: item.category.name,
          qty: 1,
        };
        this.orderList.push(mater); // Item doesn't exist, add it to the orderList
      }
    },
    add(item) {
      if (typeof item.qty === "string" && item.qty === "") {
        item.qty = 1;
      } else {
        item.qty = parseInt(item.qty) + 1;
      }
    },
    minus(item) {
      if (parseInt(item.qty, 10) < 2) return;
      item.qty = parseInt(item.qty, 10) - 1;
    },
    zeroQty(item) {
      if (
        parseInt(item.qty, 10) < 1 ||
        typeof item.qty === "string" ||
        typeof item.qty === "undefined"
      ) {
        item.qty = 1;
      }
    },

    inputQty(evt, item) {
      evt = evt ? evt : window.event;
      let charCode = evt.which ? evt.which : evt.keyCode;
      if (charCode > 31 && (charCode < 48 || charCode > 57)) {
        evt.preventDefault();
      } else {
        if (
          (typeof item.qty == "string" && item.qty == "") ||
          typeof item.qty == undefined
        ) {
          item.qty = 1;
        } else {
          item.qty = parseInt(item.qty);
        }
        return true;
      }
    },
    steps2() {
      this.e1 = 2;
    },
    deleteItem(item) {
      this.dialogDelete = true;
      this.pId = item;
    },
    deleteItemConfirm() {
      for (const key in this.item) {
        const element = this.item[key];
        if (element.id == this.pId.id) {
          element.check = false;
        }
      }
      for (const key in this.orderList) {
        const element = this.orderList[key];
        if (element.id == this.pId.id) {
          this.orderList.splice(key, 1);
          break; // Exit the loop after deleting the item
        }
      }
      this.dialogDelete = false;
    },
  },
};
</script>
<style scoped>
.tcenter >>> input {
  text-align: center;
}
</style>
