<template>
  <div>
    <v-row style="margin: auto; text-align: center" class="mt-10">
      <v-col cols="12" sm="2" style="padding-top: 20px">
        <h4>ຂໍ້ມູນຜູ້ສະໜອງ</h4>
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
          ເພີ່ມຂໍ້ມູນຜູ້ສະໜອງ
        </v-btn>
      </v-col>
    </v-row>
    <v-data-table
      :headers="Header"
      :items="item"
      :search="search"
      :items-per-page="10"
    >
      <template #[`item.idx`]="{ index }">
        <div>{{ index + 1 }}</div>
      </template>
      <template #[`item.action`]="{ item }">
        <!-- Edit button -->
        <v-btn icon color="primary" @click="editItem(item)">
          <v-icon @click="editItem(item)">mdi-pencil</v-icon>
        </v-btn>
        <!-- Delete button -->
        <v-btn @click="deleteActive(item)" icon color="error">
          <v-icon>mdi-delete</v-icon>
        </v-btn>
      </template>
    </v-data-table>
    <div
      class="table-responsive"
      style="font-size: 14px !important; margin-top: 10px"
    >
      <!-- start design dialog form aad and edit -->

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
              <span>ຈັດການຂໍ້ມູນຜູ້ສະໜອງ</span>
            </v-card-title>
            <v-card-text>
              <v-row>
                <v-col cols="10" style="margin-top: 1rem; margin-bottom: 0rem">
                  <h4>
                    <span class="span firstOverlayLine"></span>
                    <div style="margin-top: -17px">&nbsp;&nbsp; &nbsp;</div>
                  </h4>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-account-box-outline"
                    v-model="form.name"
                    label="ຊື່ຜູ້ສະໝອງ"
                    id="name"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ຜູ້ສະໝອງ']"
                    :counter="15"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-phone"
                    v-model="form.phone"
                    label="ເບີໂທ"
                    id="phone"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນເບີໂທ']"
                    :counter="15"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-email"
                    v-model="form.email"
                    label="ອີເມວ"
                    id="email"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນອີເມວ']"
                    :counter="15"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-map-marker-outline"
                    v-model="form.address"
                    label="ທີ່ຢູ່"
                    id="address"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນທີ່ຢູ່']"
                    :counter="50"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="red darken-1" text @click="dialog = false">
                ຍົກເລີກ
              </v-btn>
              <v-btn
                color="blue darken-1"
                text
                @click="save"
                :disabled="!valid"
              >
                ເພີ່ມຂໍ້ມູນ
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-form>
      <!-- end design dialog form aad and edit-->
    </div>
    <v-dialog
      v-model="dialogDelete"
      persistent
      max-width="510"
      :retain-focus="false"
    >
      <v-card>
        <v-card-title class="text-h5"
          >Are you sure you want to delete this item?</v-card-title
        >
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error" @click="close" text>ຍົກເລີກ</v-btn>
          <v-btn color="primary" @click="deleteConfirm" text :disabled="!valid"
            >ຕົກລົງ</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      Header: [
        {
          text: "ລຳດັບ",
          class: "font-weight-bold red white--text",
          value: "idx",
        },
        {
          text: "ຊື່ຜູ້ສະໜອງ",
          class: "font-weight-bold red white--text",
          value: "name",
        },
        {
          text: "ເບີໂທ",
          class: "font-weight-bold red white--text",
          value: "phone",
        },
        {
          text: "ອີເມວ",
          class: "font-weight-bold red white--text",
          value: "email",
        },
        {
          text: "ທີ່ຢູ່",
          class: "font-weight-bold red white--text",
          value: "address",
        },
        {
          text: "",
          class: "font-weight-bold red white--text",
          value: "action",
        },
      ],
      item: [],
      form: {
        name: "",
        phone: "",
        email: "",
        address: "",
      },
      editedIndex: -1,
      deleteItem: {},
      search: null,
      dialogDelete: false,
      dialog: false,
      valid: false,
    };
  },
  mounted() {
    // get data(2)
    this.getData();
  },
  computed: {
    formTitle() {
      return this.editedIndex === -1 ? "ເພີ່ມໝວດໝູ່ປື້ມ" : "ແກ້ໄຂໝວດໝູ່ປື້ມ";
    },
  },
  methods: {
    // get data(1)
    async getData() {
      try {
        const res = await this.$axios.get("/supplies");
        this.item = res.data;
      } catch (error) {
        console.error(error);
      }
    },
    editItem(item) {
      this.dialog = true;
      this.editedIndex = this.item.indexOf(item);
      this.form = { ...item };
    },
    // start delete
    async deleteActive(item) {
      this.deleteItem = Object.assign({}, item);
      this.dialogDelete = true;
    },
    async deleteConfirm() {
      await this.$axios.delete(`/supplies/${this.deleteItem.id}`);
      this.getData();
      this.dialogDelete = false;
    },
    // end delete
    close() {
      this.dialog = false;
      this.dialogDelete = false;
      this.$nextTick(() => {
        this.form = {
          name: "",
          phone: "",
          email: "",
          address: "",
        };
        this.deleteItem = {};
        this.editedIndex = -1;
      });
    },
    // insert data and edit in only btn and in a form
    async save() {
      const formData = new FormData();
      formData.append("name", this.form.name);
      formData.append("phone", this.form.phone);
      formData.append("email", this.form.email);
      formData.append("address", this.form.address);
      if (this.editedIndex == -1) {
        // insert data
        try {
          await this.$axios.post("/supplies", formData);
          alert("ເພີ່ມຂໍ້ມູນສໍາເລັດແລ້ວ");
          this.clear();
          this.getData();
        } catch (error) {
          console.error(error);
        }

        // edit data
      } else {
        try {
          await this.$axios.put(`/supplies/${this.form.id}`, {
            name: this.form.name,
            phone: this.form.phone,
            email: this.form.email,
            address: this.form.address,
          });
          alert("ແກ້ໄຂຂໍ້ມູນສໍາເລັດແລ້ວ");

          this.clear();
          this.getData();
        } catch (error) {
          console.error(error);
        }
        this.dialog = false;
      }
    },
    clear() {
      this.form = "";
    },
  },
};
</script>
