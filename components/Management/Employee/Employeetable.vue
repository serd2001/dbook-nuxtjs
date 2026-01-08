<template>
  <div>
    <v-row style="margin: auto; text-align: center" class="mt-10">
      <v-col cols="12" sm="2" style="padding-top: 20px"
        ><h4>ພະນັກງານ</h4></v-col
      >
      <!--v-col search  -->
      <v-col cols="6" sm="8" style="padding-top: 0px"
        ><v-text-field
          v-model="search"
          hide-details
          prepend-icon="mdi-magnify"
          single-line
          placeholder="ຄົ້ນຫາ"
          style="width: 90%"
        ></v-text-field
      ></v-col>
      <!-- end -->
      <v-col cols="6" sm="2"
        ><v-btn
          elevation="0"
          color="#C62828"
          dark
          class="mb-2"
          @click="dialog = true"
        >
          ເພີ່ມພະນັກງານ
        </v-btn></v-col
      >
    </v-row>
    <!-- div table -->
    <div
      class="table-responsive"
      style="font-size: 14px !important; margin-top: 10px"
    >
      <v-data-table :headers="Header" :items="item" :search="search">
        <template #[`item.idx`]="{ index }">
          <div>{{ index + 1 }}</div>
        </template>
        <template #[`item.action`]="{ item }">
          <v-btn icon color="blue" @click="editItem(item)">
            <v-icon> mdi-account-edit </v-icon>
          </v-btn>
          <v-btn icon color="error" @click="deleteActive(item)">
            <v-icon> mdi-delete </v-icon>
          </v-btn>
        </template>
      </v-data-table>
      <!-- end table -->
      <!-- start design add and design -->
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
              <span>ຈັດການຂໍ້ມູນພະນັກງານ</span>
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
                <v-card
                  @dblclick="upload"
                  width="150"
                  height="150"
                  class="mb-2 ml-5"
                  style="background-color: #941603"
                >
                  <v-img :src="url" contain width="100%" height="100%"></v-img>
                </v-card>
                <v-file-input
                  v-model="file"
                  :rules="imageRules"
                  label="Image"
                  id="file"
                  class="d-none"
                  prepend-icon="mdi-camera"
                  @change="onFileChange"
                  @click="upload"
                ></v-file-input>
                <v-row class="justify-center" no-gutters>
                  <!--  <v-btn color="primary" text @click="upload"
                    ><v-icon> mdi-tray-arrow-up </v-icon></v-btn 
                  > -->
                </v-row>
                <v-col cols="8" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-account"
                    v-model="form.name"
                    label="ຊື່"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່']"
                    :counter="50"
                  ></v-text-field>
                  <v-text-field
                    prepend-icon="mdi-account"
                    v-model="form.lastname"
                    label=" ນາມສະກຸນ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນນາມສະກຸນ']"
                    :counter="50"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-autocomplete
                    prepend-icon="mdi-account-supervisor-circle"
                    v-model="form.gender"
                    :items="getgender"
                    label="ເພດ"
                    :rules="[(v) => !!v || 'ກະລຸນາເລືອກເພດ']"
                  ></v-autocomplete>
                </v-col>

                <!-- start create date using calendar -->
                <v-col cols="6" style="margin-top: -17px">
                  <v-menu
                    ref="menu2"
                    v-model="menu2"
                    :close-on-content-click="false"
                    :return-value.sync="vdob"
                    transition="scale-transition"
                    offset-y
                    min-width="auto"
                  >
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                        v-model="vdob"
                        label="ວັນເດືອນປີເກີດ"
                        prepend-icon="mdi-calendar"
                        readonly
                        v-bind="attrs"
                        v-on="on"
                        :rules="[(v) => !!v || 'ກະລຸນາເລືອກວັນເດືອນປີເກີດ']"
                      ></v-text-field>
                    </template>
                    <v-date-picker v-model="vdob" no-title scrollable>
                      <v-btn text color="primary" @click="menu2 = false">
                        ຍົກເລີກ
                      </v-btn>
                      <v-spacer></v-spacer>
                      <v-btn
                        text
                        color="primary"
                        @click="$refs.menu2.save(vdob)"
                      >
                        ເລືອກ
                      </v-btn>
                    </v-date-picker>
                  </v-menu>
                </v-col>
                <!-- end create canlendar -->

                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-cellphone"
                    v-model="form.phone"
                    label="ເບີໂທ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນເບີໂທ']"
                    :counter="15"
                  ></v-text-field>
                </v-col>

                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-map-marker"
                    v-model="form.address"
                    label="ທີ່ຢູ່"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນທີ່ຢູ່']"
                    :counter="50"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-account"
                    v-model="form.password"
                    label="ລະຫັດ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນລະຫັດຜ່ານ']"
                    :counter="20"
                  ></v-text-field>
                </v-col>

                <v-col cols="4" style="margin-top: -17px">
                  <v-autocomplete
                    prepend-icon="mdi-list-status"
                    v-model="form.status"
                    :items="getstatus"
                    label="ສະຖານະ"
                    :rules="[(v) => !!v || 'ກະລຸນາເລືອກສະຖານະ']"
                  ></v-autocomplete>
                </v-col>
              </v-row>
            </v-card-text>

            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="red darken-1" text @click="close"> ຍົກເລີກ </v-btn>
              <v-btn
                color="blue darken-1"
                text
                :disabled="!valid"
                @click="adddata"
              >
                ບັນທືກ
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-form>
      <!-- design end add and edit -->

      <!-- dialogDelete -->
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
        text: "ຊື",
        class: "font-weight-bold red white--text",
        value: "name",
      },
      {
        text: "ນາມສະກຸນ",
        class: "font-weight-bold red white--text",
        value: "lastname",
        //class: "red ",
      },
      {
        text: "ເພດ",
        class: "font-weight-bold red white--text",
        value: "gender",
      },
      {
        text: "ວັນເດືອນປີເກີດ",
        class: "font-weight-bold red white--text",
        value: "dob",
      },
      {
        text: "ເບີໂທລະສັບ",
        class: "font-weight-bold red white--text",
        value: "phone",
      },
      {
        text: "ທີ່ຢູ່",
        class: "font-weight-bold red white--text",
        value: "address",
      },

      {
        text: "ລະຫັດຜ່ານ",
        class: "font-weight-bold red white--text",
        value: "password",
      },
      {
        text: "ສະຖານະ",
        class: "font-weight-bold red white--text",
        value: "status",
      },
      {
        text: "",
        class: "font-weight-bold red white--text",
        value: "action",
      },
    ],
    item: {},
    dialogDelete: false,
    item: [],
    search: null,
    vdob: null,
    menu2: null,
    getgender: ["ຊາຍ", "ຍິງ"],
    getstatus: ["admin", "employee"],
    form: {},
    editedIndex: -1,
    deleteItem: {},
    file: null,
    dialog: false,
    valid: false,
    imageRules: [(v) => !!v || "Image is required"],
    url: "",
    file: "",
    edit: "",
  }),
  // call
  mounted() {
    this.getdata();
  },
  computed: {
    formTitle() {
      return this.editedIndex === -1 ? "ເພີ່ມ" : "ແກ້ໄຂ";
    },
  },

  methods: {
    // get data from database
    async getdata() {
      var res = await this.$axios.get("/employee");
      this.item = Object.values(res.data);
      //alert(JSON.stringify(this.item));
      // console.log(this.item);
    },
    // delete data
    async deleteActive(item) {
      this.deleteItem = Object.assign({}, item);
      this.dialogDelete = true;
    },

    async deleteConfirm() {
      await this.$axios.delete(`/employee/${this.deleteItem.id}`);
      this.getdata();
      this.dialogDelete = false;
    },
    // async adddata() {
    //   await this.$axios.post("/employee", data).then((res) => {
    //     alert("ເພີ່ມຂໍ້ມູນສໍາເລັດແລ້ວ");
    //   });
    //   this.cleadata();
    // },
    editItem(item) {
      this.dialog = true;
      this.editedIndex = this.item.indexOf(item);
      var data = {
        id: item.id,
        name: item.name,
        lastname: item.lastname,
        gender: item.gender,
        phone: item.phone,
        email: item.email,
        address: item.address,
        password: item.password,
        status: item.status,
      };
      this.form = data;
      this.vdob = item.dob;

      this.file = item.image_url;
      this.url = item.image_url;
    },
    close() {
      this.dialog = false;
      this.dialogDelete = false;
      this.$nextTick(() => {
        this.form = {};
        this.deleteItem = {};
        this.editedIndex = -1;
        this.vdob = "";
        this.file = "";
        this.url = "";
      });
    },
    async adddata() {
      // alert(JSON.stringify(data));
      if (this.editedIndex == -1) {
        const formData = new FormData();
        formData.append("name", this.form.name);
        formData.append("lastname", this.form.lastname);
        formData.append("gender", this.form.gender);
        formData.append("dob", this.vdob);
        formData.append("phone", this.form.phone);
        formData.append("email", this.form.email);
        formData.append("address", this.form.address);
        formData.append("password", this.form.password);
        formData.append("profile_image", this.file);
        formData.append("status", this.form.status);

        // insert data
        try {
          await this.$axios.post("/employee", formData);
          alert("ເພີ່ມຂໍ້ມູນສໍາເລັດແລ້ວ");
          this.close();
          this.getdata();
        } catch (error) {
          console.error(error);
        }

        // edit data
      } else {
        try {
          //console.log("data", this.form);
          this.edit = "put";
          const formData = new FormData();
          formData.append("name", this.form.name);
          formData.append("lastname", this.form.lastname);
          formData.append("gender", this.form.gender);
          formData.append("dob", this.vdob);
          formData.append("phone", this.form.phone);
          formData.append("email", this.form.email);
          formData.append("address", this.form.address);
          formData.append("password", this.form.password);
          formData.append("profile_image", this.file);
          formData.append("status", this.form.status);
          formData.append("_method", this.edit);
          await this.$axios
            .post(`/employee/${this.form.id}`, formData)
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
    onFileChange(e) {
      // const file =
      //   e.target.files && e.target.files.length > 0 ? e.target.files[0] : null;
      // if (file) {
      //   this.file = file;
      //   this.url = URL.createObjectURL(file);
      // }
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
