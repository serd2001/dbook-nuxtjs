<template>
  <v-card class="elevation-1">
    <v-row justify="center">
      <h2 class="mt-10 mb-5">ຮັບການສັ່ງຊື້ສິນຄ້າຈາກລູກຄ້າ</h2>
    </v-row>
    <v-divider></v-divider>
    <v-tabs
      class="pa-1"
      v-model="tabs"
      centered
      grow
      slider-color="#9C27B0"
      slider-size="3"
      color="#9C27B0"
      background-color="transparent"
    >
      <v-tab
        class="pt-5"
        background-color="transparent"
        v-for="n in 3"
        :key="n"
      >
        <h2 v-if="n == 1">ປະຫວັດການຮັບສັ່ງຊື້ປື້ມ</h2>
        <v-badge v-if="n == 2" color="error" :content="newOrders.length">
          <h2>ລາຍການສັ່ງຊື້ສິນຄ້າໃໝ່</h2>
        </v-badge>
        <h2 v-if="n == 3">ຮັບສັ່ງຊື້ສິນຄ້າ</h2>
      </v-tab>
    </v-tabs>
    <v-divider></v-divider>
    <v-tabs-items v-model="tabs">
      <v-tab-item>
        <v-card flat>
          <v-data-table
            :search="search"
            :headers="headertest"
            :items="header"
            :single-expand="true"
            item-key="idx"
            :expanded.sync="expanded"
            show-expand
            class="elevation-3"
          >
            <template v-slot:top>
              <v-toolbar flat>
                <v-toolbar-title>ຂໍ້ມູນປະຫວັດການຮັບສັ່ງຊື້ປື້ມ</v-toolbar-title>
                <v-divider class="mx-4" inset vertical></v-divider
                ><v-spacer></v-spacer>
                <v-text-field
                  v-model="search"
                  append-icon="mdi-magnify"
                  label="ຄົ້ນຫາຂໍ້ມູນ"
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
              <div>
                {{ index + 1 }}
              </div>
            </template>
          </v-data-table>
        </v-card>
      </v-tab-item>
      <!-- _______________________________________________________________-2-___________________________________ -->

      <v-tab-item>
        <v-card flat>
          <v-data-table
            :search="newsearch"
            :headers="newHeaders"
            :items="newOrders"
            :single-expand="true"
            :expanded.sync="newexpanded"
            item-key="idx"
            show-expand
            class="elevation-3"
          >
            <template v-slot:top>
              <v-toolbar flat>
                <v-toolbar-title>ລາຍການສັ່ງຊື້ສິນຄ້າ</v-toolbar-title>
                <v-divider class="mx-4" inset vertical></v-divider
                ><v-spacer></v-spacer>
                <v-text-field
                  v-model="newsearch"
                  append-icon="mdi-magnify"
                  label="ຄົ້ນຫາຂໍ້ມູນ"
                  single-line
                  outlined
                  dense
                  hide-details
                ></v-text-field>
                <v-spacer></v-spacer>
              </v-toolbar>
            </template>
            <template #[`item.actions`]="{ item }">
              <v-icon large color="#C51162" @click="editeItem(item)">
                mdi-cart-check
              </v-icon>
            </template>
            <template #[`item.detail`]="{ item }">
              <v-icon large color="#C51162" @click="getaddress(item)">
                mdi-eye
              </v-icon>
            </template>
            <template #[`item.idx`]="{ index }">
              <div>
                {{ index + 1 }}
              </div>
            </template>
          </v-data-table>
          <v-dialog v-model="dialogaddress" max-width="500">
            <v-card>
              <v-card-title
                style="
                  height: 80px;
                  font-size: 22px;
                  display: flex;
                  justify-content: center;
                  background-color: #c62828;
                  color: white;
                "
              >
                <span>ສະຖານທີ່ການຈັດສົ່ງ</span>
              </v-card-title>
              <v-card-text class="mt-5">
                <h4>ຊື່: {{ address.name }}</h4>
                <h4>ເບີໂທ: {{ address.phone }}</h4>
                <h4>ບ້ານ: {{ address.village }}</h4>
                <h4>ເມືອງ: {{ address.district }}</h4>
                <h4>ແຂວງ: {{ address.province }}</h4>
                <h4>ບໍລີສັດຂົນສົ່ງ: {{ address.express }}</h4>
                <h4>ສາຂາ: {{ address.branch }}</h4>
              </v-card-text>
            </v-card>
          </v-dialog>
        </v-card>
      </v-tab-item>
      <!-- _______________________________________________________-333-_______________________________________ -->
      <v-tab-item>
        <v-card class="elevation-0">
          <v-row no-gutters class="ma-3 ml-1">
            <v-col cols="12" md="4" class="align-center">
              <v-card width="100%" height="52" flat class="ma-1 pa-3">
                <h4>
                  ໃບບີນ: <span>{{ getOrderId.id }}</span>
                </h4>
              </v-card>
            </v-col>
            <v-col cols="12" md="4" class="align-center">
              <v-card width="100%" height="52" flat class="ma-1 pa-3">
                <h4>
                  ຜູ້ສັ່ງຊື້:<span> {{ getOrderId.uname }}</span>
                </h4>
              </v-card>
            </v-col>
            <v-col cols="12" md="4" class="align-center">
              <v-card width="100%" height="52" flat class="ma-1 pa-3">
                <h4>
                  ເບີໂທ:<span> {{ getOrderId.phone }}</span>
                </h4>
              </v-card>
            </v-col>
          </v-row>
          <v-data-table
            :headers="recievedetailHeader"
            :items="editList"
            hide-default-footer
            class="elevation-2 mx-2"
          >
            <template v-slot:item="{ item, index }">
              <tr v-ripple="{ class: `white--text` }">
                <td>{{ index + 1 }}</td>
                <!-- <td>
                  <v-img
                    :src="item.profile"
                    width="100"
                    height="100"
                    contain
                  ></v-img>
                </td> -->
                <td>{{ item.book_name }}</td>
                <td>{{ item.qty }}</td>
                <td>{{ item.sale_price }}</td>
                <!-- <td>{{ item.unitName }}</td> -->
                <!-- <td>{{ item.qty }}</td> -->
                <!-- <td>
                  {{ String(item.price).replace(/(.)(?=(\d{3})+$)/g, "$1 ") }}
                </td> -->
                <td>
                  {{ currency(parseInt(item.qty) * parseInt(item.sale_price)) }}
                </td>
                <td>
                  <v-row no-gutters class="justify-center">
                    <v-icon
                      class="mr-2"
                      color="error"
                      @click="deleteByItem(item)"
                    >
                      mdi-delete
                    </v-icon>
                  </v-row>
                </td>
              </tr>
            </template>
            <template v-slot:footer>
              <v-row class="ma-5" align="center" justify="center">
                <v-spacer></v-spacer>
                <v-spacer></v-spacer>
                <h3>
                  ຮູບຢືນຢັນການຈ່າຍ:
                  <span
                    ><v-img
                      :src="getOrderId.image_url"
                      @click="dialogImage = true"
                      width="100"
                      height="100"
                      contain
                    ></v-img
                  ></span>
                </h3>
                <v-img height="50" width="30"></v-img>
                <v-spacer></v-spacer>
                <!-- getMoney of shop -->
                <!-- <template v-for="(item, i) in getAllMoney">
                  <v-row :key="i">
                    <div class="d-flex">
                      <p class="black--text">ຊື່ຮ້ານ:</p>
                      <p class="ml-2">{{ item.shop_name }}</p>
                      <p class="black--text">ລວມເງິນ:</p>
                      <p class="ml-2">{{ item.sumMoney }}</p>
                    </div>
                  </v-row>
                </template> -->
                <h3>
                  ລວມເປັນ:
                  <span> {{ currency(Sum) }}</span>
                </h3>
              </v-row>
            </template>
          </v-data-table>
          <!-- dialog image confirm -->
          <v-dialog v-model="dialogImage" max-width="500">
            <v-card>
              <v-img :src="getOrderId.image_url"></v-img>
            </v-card>
          </v-dialog>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              style="font-size: 20px; font-weight: bold"
              color="red"
              rounded
              class="mb-5 mr-3"
              @click="deleteorder"
            >
              <v-icon left large> mdi-close-circle </v-icon>
              ຍົກເລິກ
            </v-btn>
            <v-btn
              style="font-size: 20px; font-weight: bold"
              color="#1DE9B6"
              rounded
              class="mb-5 mr-5"
              @click="updateOrder"
            >
              <v-icon left large> mdi-check-circle </v-icon>
              ຢຶນຢັນຮັບສັ່ງຊື້
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-tab-item>
    </v-tabs-items>
    <!-- dialog deleteByItem -->
    <v-dialog v-model="dialogDelete" max-width="700px">
      <v-card rounded>
        <v-row justify="center">
          <div class="mt-4" style="font-size: 25px; font-weight: bold">
            ລຶບຂໍ້ມູນ
          </div>
        </v-row>
        <v-divider class="mt-2 mb-2"></v-divider>
        <v-card-title
          style="font-size: 22px; font-weight: bold; font-family: NotoSansLao"
          >ທ່ານຕ້ອງການລຶບສິນຄ້າລາຍການນີ້ບໍ...?</v-card-title
        >
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="error"
            text
            style="font-size: 18px; font-weight: bold"
            @click="dialogDelete = false"
            >ຍົກເລິກ</v-btn
          >
          <v-btn
            color="primary accent-3"
            text
            style="font-size: 18px; font-weight: bold"
            @click="deleteByItemConfirm"
            >ຢຶນຢັນລຶບ</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>
  <script>
import currency from "currency.js";

export default {
  layout: "admin",
  data() {
    return {
      tabs: 1,
      text: "",
      dialog: false,

      search: "",
      comment: {
        admin_id: "",
        receive_content: "",
        status: null,
      },
      newsearch: "",
      dialogDelete: false,
      dialogImage: false,
      expanded: [],
      newexpanded: [],
      editList: [],
      delByItem: [],
      newOrders: [],
      getOrderId: { emp_id: "" },
      getAllMoney: {},
      address: {},
      order: [],
      header: [],
      dialogaddress: false,
      headertest: [
        { text: "ລໍາດັບ", value: "idx" },
        // ແລ້ວໂຕ ທີ່ດຶງຈາກເອພີໄໂອ
        {
          text: "ໃບສັ່ງຊື້",
          align: "start",
          value: "sale_id",
        },
        { text: "ປື້ມ", value: "book_name" },
        { text: "ຜູ້ສັ່ງຊື້", value: "user_name" },
        { text: "ວັນທີ່ສັ່ງຊື້", value: "date" },
        { text: "ລາຄາ", value: "sale_price" },
        { text: "ຈໍານວນ", value: "qty" },
        { text: "ລວມລາຄາທັງໝົດ", value: "total" },

        //{ text: "ລາຍລະອຽດ", value: "data-table-expand" },
      ],
      detailHeader: [
        { text: "ລໍາດັບ", value: "idx" },
        {
          text: "ຮູບ",
          align: "center",
          sortable: false,
          value: "image",
        },
        { text: "ຊື່ສິນຄ້າ", value: "pro_name" },
        { text: "ປະເພດ", value: "category" },
        { text: "ສີ", value: "color" },
        { text: "ຂະໜາດ", value: "size" },
        { text: "ຈໍານວນ", value: "qty" },
        { text: "ລາຄາ(ກິບ)", value: "price" },
        { text: "ລາຄາລວມ(ກິບ)", value: "price*qty" },
      ],
      newHeaders: [
        { text: "ລໍາດັບ", value: "idx" },
        { text: "ຜູ້ສັ່ງຊື້", value: "uname" },
        { text: "ເບີ້ໂທ", value: "phone" },
        { text: "ວັນທີ່ສັ່ງຊື້", value: "date" },
        { text: "ຮັບສັ່ງຊື້", value: "actions" },
        { text: "ລາຍລະອຽດທີ່ຢູ່", value: "detail" },
      ],
      items: [
        {
          text: "dd",
          value: "idx",
          text: "ຜູ້ສັ່ງຊື້",
          value: "fullName",
          text: "ເບີ້ໂທ",
          value: "tel",
          text: "ວັນທີ່ສັ່ງຊື້",
          value: "date",
          text: "ຮັບສັ່ງຊື້",
          value: "actions",
        },
      ],
      recievedetailHeader: [
        { text: "ລໍາດັບ", value: "idx" },
        // {
        //   text: "ຮູບ",
        //   sortable: false,
        //   value: "profile",
        // },
        // { text: "ຊື່ຮ້ານ", value: "shop_ame" },
        { text: "ຊື່ປື້ມ", value: "book_name" },
        // { text: "ປະເພດ", value: "typeName" },
        // { text: "ຫົວໜ່ວຍ", value: "unitName" },
        { text: "ຈໍານວນ", value: "qty" },
        { text: "ລາຄາ(ກິບ)", value: "price" },
        { text: "ລາຄາລວມ(ກິບ)", value: "price*qty" },
        { text: "ລົບອອກ", value: "actions", align: "center", sortable: false },
      ],
    };
  },
  computed: {
    Sum() {
      var sum = 0;
      for (let key in this.editList) {
        let el = this.editList[key];
        sum = sum + parseInt(el.qty) * parseInt(el.sale_price);
      }
      return sum;
    },
  },
  mounted() {
    this.getOrderByCustomer();

    this.gethistory();
    console.log(this.gethistory());
  },
  methods: {
    async gethistory() {
      const res = await this.$axios.$get("/getsaledetailhistory");
      this.header = res.details;
      console.log("gggggg", this.header);
    },
    async getOrderByCustomer() {
      const res = await this.$axios.$get("/getorderdata");
      this.newOrders = res.data;
    },
    async editeItem(item) {
      //select order
      const res1 = await this.$axios.$get(`/getimage/${item.id}`);
      //select order detail
      const res = await this.$axios.$get(`/getsaledetailbyid/${item.id}`);
      // select Money by shop
      // const allMoneyByShop = await this.$axios.$get(
      //   `/order/getMoney/${item.order_id}`
      // );

      // this.getAllMoney = allMoneyByShop.order;
      this.getOrderId = res1[0];
      this.editList = res.details;
      this.tabs = 2;
    },
    async updateOrder() {
      const date = new Date().toJSON().slice(0, 10);
      this.getOrderId.emp_id = this.$cookies.get("emp_id");
      await this.$axios.put(`/salesss/${this.getOrderId.id}`).then((res) => {
        alert("seccess");

        //this.$toast.success("success");
      });
      // update receive_content totable comment
      // this.comment.admin_id = this.$cookies.get("user_id");
      // this.comment.receive_content =
      //   "ເຮົາໄດ້ຮັບລາຍການສັ່ງຊື້ຂອງທ່ານແລ້ວ ກະລຸນາລໍຖ້າເຮົາຕິດຕໍ່ຫາ....";
      // this.comment.status = 1;
      // await this.$axios.put(
      //   `/comment/${this.getOrderId.order_id}`,
      //   this.comment
      // );
      this.getOrderByCustomer();
      this.cancel();
    },
    async deleteorder() {
      await this.$axios.delete(`/sales/${this.getOrderId.id}`);
      alert("ລືບສໍາເລັດແລ້ວ");
      this.getOrderByCustomer();
      this.cancel();
    },
    cancel() {
      this.tabs = 1;
      this.getOrderId = {};
      this.editList = [];
    },
    deleteByItem(item) {
      this.dialogDelete = true;
      this.delByItem = item;
      //console.log(this.delByItem.id);
    },
    async deleteByItemConfirm() {
      this.editList.splice(this.delByItem.indexOf, 1);
      //alert(this.editList.length)
      // await this.$axios.delete(`/cus_order/detail/byId/${this.delByItem.id}`)

      // //update
      // this.proQty.pro_id = this.delByItem.pro_id
      // this.proQty.qty = this.delByItem.qty
      // await this.$axios.put(
      //   `/product/UpdateQtyIm/${this.proQty.pro_id}`,
      //   this.proQty
      // )
      this.dialogDelete = false;
      if (this.editList.length <= 0) {
        this.cancel();
      }
    },
    getaddress(item) {
      this.address = item;
      this.dialogaddress = true;
    },
  },
};
</script>
  