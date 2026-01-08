<template>
  <div>
    <v-row style="margin: auto; text-align: center" class="mt-10">
      <v-col cols="12" sm="2" style="padding-top: 20px">
        <h4>ຂໍ້ມູນປື້ມ</h4>
      </v-col>
      <v-col cols="6" sm="8" style="padding-top: 0px">
        <v-text-field
          v-model="search"
          hide-details
          prepend-icon="mdi-magnify"
          single-line
          placeholder="ຄົ້ນຫາ"
          style="width: 90%"
        ></v-text-field>
      </v-col>
      <v-col cols="6" sm="2">
        <v-btn
          elevation="0"
          color="#C62828"
          dark
          class="mb-2"
          @click="dialog = true"
        >
          ເພີ່ມຂໍ້ມູນປື້ມ
        </v-btn>
      </v-col>
    </v-row>
    <div
      class="table-responsive"
      style="font-size: 14px !important; margin-top: 10px"
    >
      <v-data-table :headers="Header" :items="item" :search="search">
        <template #[`item.idx`]="{ index }">
          <div>{{ index + 1 }}</div>
        </template>
        <!-- to category -->
        <template #[`item.category_name`]="{ item }">
          <div>{{ item.category.name }}</div>
        </template>
        <!-- end -->
        <template #[`item.action`]="{ item }">
          <v-btn icon color="blue" @click="editItem(item)">
            <v-icon> mdi-account-edit </v-icon>
          </v-btn>
          <v-btn icon color="error" @click="deleteActive(item)">
            <v-icon> mdi-delete </v-icon>
          </v-btn>
        </template>
      </v-data-table>
      <!-- start design -->
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-dialog v-model="dialog" max-width="700">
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
              <span>ຈັດການຂໍ້ມູນປື້ມ</span>
            </v-card-title>
            <v-card-text>
              <v-row>
                <v-col cols="10" style="margin-top: 1rem; margin-bottom: 0rem">
                  <h4>
                    <span class="span firstOverlayLine"></span>
                    <div style="margin-top: -17px">&nbsp;&nbsp; &nbsp;</div>
                  </h4>
                </v-col>
                <!-- image -->

                <v-col cols="10" class="justify-center mt- -5 ml-5">
                  <v-card
                    @dblclick="upload"
                    width="150"
                    height="150"
                    class="justify-center mt- -4 mx-auto"
                    style="
                      background-color: #941603;
                      border-radius: 8px;
                      overflow: hidden;
                      cursor: pointer;
                    "
                  >
                    <v-img :src="url"></v-img>
                  </v-card>
                  <v-file-input
                    v-model="file"
                    :rules="imageRules"
                    label="Image"
                    id="file"
                    class="d-none"
                    @change="onFileChange"
                    @click="upload"
                  ></v-file-input>
                </v-col>

                <!-- <v-row class="justify-center" no-gutters> </v-row> -->
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-identifier"
                    v-model="form.ISBN"
                    label="ລະຫັດISBN"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນລະຫັດISBN']"
                    :counter="50"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-book"
                    v-model="form.name"
                    label="ຊື່ປື້ມ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ປື້ມ']"
                    :counter="50"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-autocomplete
                    prepend-icon="mdi-book-plus-outline"
                    v-model="form.category_id"
                    :items="categories"
                    item-text="name"
                    item-value="id"
                    label="ໝວດໝູ່"
                    :rules="[(v) => !!v || 'ກະລຸນາເລືອກໝວດໝູ່']"
                  ></v-autocomplete>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-account-check"
                    v-model="form.author"
                    label="ຜູ້ຂຽນປື້ມ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ຜູ້ຂຽນປື້ມ']"
                    :counter="50"
                  ></v-text-field>
                </v-col>

                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-format-list-numbered-rtl"
                    v-model="form.quantity"
                    label="ຈໍານວນ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຈໍານວນ']"
                    :counter="15"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-account"
                    v-model="form.order_price"
                    label="ລາຄາຊື້"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນລາຄາຊື້']"
                    :counter="20"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-account"
                    v-model="form.sale_price"
                    label="ລາຄາຂາຍ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນລາຄາຂາຍ']"
                    :counter="20"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="red darken-1" text @click="close"> ຍົກເລີກ </v-btn>
              <v-btn
                color="blue darken-1"
                @click="save"
                text
                :disabled="!valid"
              >
                ເພີ່ມຂໍ້ມູນ
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-form>
      <!-- end design -->
      <v-dialog
        v-model="dialogDelete"
        persistent
        max-width="510"
        :retain-focus="false"
      >
        <v-card>
          <v-card-title class="text-h5"
            >ເຈົ້າຕ້ອງການລືບຂໍ້ມູນນີ້ບໍ ?</v-card-title
          >
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="error" text @click="dialogDelete = false"
              >ຍົກເລີກ</v-btn
            >
            <v-btn color="primary" text @click="deleteConfirm">ຕົກລົງ</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </div>
</template>
<script>
export default {
  data: () => ({
    Header: [
      {
        text: "ລໍາດັບ",
        class: "font-weight-bold red white--text",
        value: "idx",
      },
      {
        text: "ລະຫັດISBN",
        class: "font-weight-bold red white--text",
        value: "ISBN",
      },

      {
        text: "ຊື່ປື້ມ",
        class: "font-weight-bold red white--text",
        value: "name",
      },
      {
        text: "ໝວດໝູ່",
        class: "font-weight-bold red white--text",
        value: "category_name",
      },
      {
        text: "ຜູ້ຂຽນປື້ມ",
        class: "font-weight-bold red white--text",
        value: "author",
      },
      {
        text: "ຈໍານວນປື້ມ",
        class: "font-weight-bold red white--text",
        value: "quantity",
      },
      {
        text: "ລາຄາຊື້",
        class: "font-weight-bold red white--text",
        value: "order_price",
      },
      {
        text: "ລາຄາຂາຍ",
        class: "font-weight-bold red white--text",
        value: "sale_price",
      },
      {
        text: "",
        class: "font-weight-bold red white--text",
        value: "action",
      },
    ],
    item: [], // Initialize as an empty array
    form: {},
    file: null,
    dialog: false,
    valid: false,
    imageRules: [(v) => !!v || "Image is required"],
    url: "",
    file: "",
    editedIndex: -1,
    deleteItem: {},
    search: null,
    dialogDelete: false,
    categories: [],
    edit: "",
    getstatus: ["admin", "employee"],
  }),

  mounted() {
    this.getdata();
    this.getcategory(); //call get data in category
  },
  computed: {},

  methods: {
    // get data
    async getdata() {
      try {
        var res = await this.$axios.get("/book");
        this.item = res.data.data; // Assign the book items array to bookItems
      } catch (error) {
        console.error(error);
      }
    },
    //delete data book
    async deleteActive(item) {
      this.deleteItem = Object.assign({}, item);
      this.dialogDelete = true;
    },

    async deleteConfirm() {
      await this.$axios.delete(`/book/${this.deleteItem.id}`);
      this.getdata();
      this.dialogDelete = false;
    },
    //colse and clear after getdata
    close() {
      this.dialog = false;
      this.dialogDelete = false;
      this.$nextTick(() => {
        this.form = {};
        this.deleteItem = {};
        this.editedIndex = -1;
        this.file = "";
        this.url = "";
      });
    },

    //get data to dialog form
    editItem(item) {
      this.dialog = true;
      this.editedIndex = this.item.indexOf(item);
      var data = {
        id: item.id,
        ISBN: item.ISBN,
        name: item.name,
        category_id: item.category_id,
        author: item.author,
        quantity: item.quantity,
        order_price: item.order_price,
        sale_price: item.sale_price,
      };
      this.form = data;
      this.file = item.image_url;
      this.url = item.image_url;
    },
    //  save and edit in only btn
    async save() {
      if (this.editedIndex == -1) {
        const formData = new FormData();
        formData.append("ISBN", this.form.ISBN);
        formData.append("name", this.form.name);
        formData.append("category_id", this.form.category_id);
        formData.append("author", this.form.author);
        formData.append("quantity", this.form.quantity);
        formData.append("order_price", this.form.order_price);
        formData.append("sale_price", this.form.sale_price);
        formData.append("image", this.file);
        console.log(formData);
        // insert data
        try {
          await this.$axios.post("/book", formData);
          alert("ເພີ່ມຂໍ້ມູນສໍາເລັດແລ້ວ");
          this.close();
          this.getdata();
        } catch (error) {
          console.error(error);
        }

        // edit data
      } else {
        try {
          this.edit = "put";
          const formData = new FormData();
          formData.append("ISBN", this.form.ISBN);
          formData.append("name", this.form.name);
          formData.append("category_id", this.form.category_id);
          formData.append("author", this.form.author);
          formData.append("quantity", this.form.quantity);
          formData.append("order_price", this.form.order_price);
          formData.append("sale_price", this.form.sale_price);
          formData.append("image", this.file);
          formData.append("_method", this.edit);

          //console.log("data", this.form);
          await this.$axios
            .post(`/book/${this.form.id}`, formData)
            .then((res) => {
              alert("ແກ້ໄຂຂໍ້ມູນສໍາເລັດແລ້ວ");
            })
            .catch((err) => {
              console.log(err);
            });
          this.close();
          this.getdata();
        } catch (error) {
          console.error(error);
        }
        this.dialog = false;
      }
    },
    // get data from category
    async getcategory() {
      try {
        const res = await this.$axios.get("/category");
        this.categories = res.data; // Assuming the response contains an array of category objects
      } catch (error) {
        console.error(error);
      }
    },
    onFileChange(e) {
      if (e) {
        this.url = URL.createObjectURL(e);
      }
    },
    upload() {
      document.getElementById("file").click();
    },
  },
};
</script>