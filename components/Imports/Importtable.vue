<template>
  <div>
    <v-card flat>
      <v-card-title>
        <v-row class="mt-5 mr-5">
          <v-col cols="6"> <h1>ນຳປື້ມເຂົ້າ</h1></v-col>
          <v-col cols="6" class="justify-end text-h6 d-flex"
            ><v-btn class="blue--text" elevation="0" to="/Import/history"
              ><v-icon>mdi-history</v-icon> ປະຫວັດ</v-btn
            ></v-col
          >
        </v-row>
      </v-card-title>
      <v-card-text class="mt-10">
        <div>
          <v-data-table :headers="header" :items="orderDetailById">
            <template #top>
              <v-toolbar flat>
                <v-toolbar-title>ລາຍການນຳປື້ມເຂົ້າ</v-toolbar-title>
                <v-divider class="mx-4" inset vertical></v-divider>
                <v-spacer></v-spacer>
                <v-select
                  :items="order.data"
                  item-value="id"
                  item-text="id"
                  clearable
                  deletable-chips
                  auto-select-firsts
                  clips
                  v-model="select.id"
                  @change="selected"
                  append-icon="mdi-magnify"
                  label="ຄົ້ນຫາ"
                  outlined
                  dense
                  single-line
                  hide-details
                ></v-select>
                <v-spacer></v-spacer>
              </v-toolbar>
              <v-divider></v-divider>
            </template>
            <!-- <template #[`item.idx`]="{ index }">
                          {{ index + 1 }}
                        </template> -->
            <template #body="{ items, headers }">
              <tbody>
                <tr
                  v-for="(item, idx) in items"
                  :key="idx"
                  v-ripple="{ class: `white--text` }"
                >
                  <td v-for="(header, key) in headers" :key="key">
                    <div v-if="headers[key] == headers[0]">
                      {{ idx + 1 }}
                    </div>

                    <!-- disign add price -->
                    <v-edit-dialog
                      v-else
                      v-ripple="{ class: `error--text` }"
                      :return-value.sync="item[header.value]"
                      large
                    >
                      {{ item[header.value] }}
                      <template #input>
                        <v-text-field
                          v-if="
                            headers[key] == headers[6] ||
                            headers[key] == headers[8]
                          "
                          v-model="item[header.value]"
                          label="Edit"
                          single-line
                          @keypress="CheckNumber($event)"
                        >
                        </v-text-field>
                        <v-text-field
                          v-else
                          v-model="item[header.value]"
                          label="Edit"
                          single-line
                        ></v-text-field>
                      </template>
                    </v-edit-dialog>
                  </td>
                  <td>
                    <v-icon color="red" @click="deleteItem(idx)">
                      mdi-delete
                    </v-icon>
                  </td>
                </tr>
              </tbody>
            </template>
            <!-- <template #[`item.action`]="{ item }">
                  <v-btn icon>
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </template> -->
          </v-data-table>
        </div>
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
            @click="deleteConfirm"
            color="primary"
            text
            style="font-size: 20px; font-family: NotoSansLao"
            >ຢຶນຢັນລຶບ</v-btn
          >
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-card flat>
      <!-- Button Save -->
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn elevation="0" color="primary" @click="save" :loading="loading"
          >ຢືນຢັນ</v-btn
        >
      </v-card-actions>
    </v-card>
  </div>
</template>
    <script>
export default {
  data: () => ({
    header: [
      { text: "ລຳດັບ", class: "black--text font-weight-bold", value: "idx" },
      {
        text: "ຊື່ປື້ມ",
        class: "black--text font-weight-bold",
        value: "name",
      },
      // {
      //   text: "ປະເພດປື້ມ",
      //   class: "black--text font-weight-bold",
      //   value: "cate",
      // },
      {
        text: "ຈຳນວນ",
        class: "black--text font-weight-bold",
        value: "quantity",
      },
      { text: "ລາຄາ", class: "black--text font-weight-bold", value: "price" },
      { text: "", class: "black--text font-weight-bold", value: "action" },
    ],
    order: [],
    dialog: false,
    dialogDelete: false,
    deleteItemById: "",
    delete: [],
    orderDetailById: [],
    select: {
      id: "",
      status: "confirm",
    },
    loading: false,
    importBy: {
      emp_id: "",
      detail: [],
    },
    proList: {
      id: null,
      qty: null,
    },
    reportBudget: {
      name: null,
      revue: 0,
      income: 0,
      date: null,
    },
  }),
  computed: {},
  mounted() {
    this.getOrder();
  },
  methods: {
    // select id from order table
    async getOrder() {
      const res = await this.$axios.$get("/getdataorder");
      this.order = res;
    },
    deleteItem(id) {
      this.deleteItemById = id;
      this.dialogDelete = true;
    },
    deleteConfirm() {
      this.orderDetailById.splice(this.deleteItemById, 1);
      this.dialogDelete = false;
    },
    // select id from order table by id
    async selected() {
      if (!this.select.id || this.select.id == "") {
        this.select.id = "";
        this.orderDetailById = [];
        return;
      }

      this.orderDetailById = [];
      const res = await this.$axios.$get(`/getdataorderbyid/${this.select.id}`);
      for (let i in res.data) {
        let el = res.data[i];
        let obj = {
          book_id: el.book_id,
          name: el.name,
          quantity: el.quantity,
          price: 0,
        };
        this.orderDetailById.push(obj);
      }
      //  alert(JSON.stringify(this.orderDetailById));
    },

    async save() {
      this.loading = true;
      this.importBy.emp_id = this.$cookies.get("id"); //get id who login
      this.importBy.detail = [];

      this.importBy.orderr_id = this.select.id;
      for (let i in this.orderDetailById) {
        let el = this.orderDetailById[i];

        let obj = {
          book_id: el.book_id,
          qty: el.quantity,
          price: el.price,
        };
        this.importBy.detail.push(obj);
      }
      await this.$axios.post("/importbook", this.importBy);

      alert("ນໍາເຂົ້າສໍາເລັດແລ້ວ");
      // reset
      this.importBy = {
        emp_id: "",
        detail: [],
      };
      this.orderDetailById = [];
      this.loading = false;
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
    