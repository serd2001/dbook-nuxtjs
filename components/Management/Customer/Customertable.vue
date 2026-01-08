<template>
  <div>
    <v-row style="margin: auto; text-align: center" class="mt-10">
      <v-col cols="12" sm="2" style="padding-top: 20px"><h4>ລູກຄ້າ</h4></v-col>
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
          ເພີ່ມຂໍ້ມູນລູກຄ້າ
        </v-btn></v-col
      >
    </v-row>
    <!-- div table -->
    <div
      class="table-responsive"
      style="font-size: 14px !important; margin-top: 10px"
    >
      <v-data-table :headers="Header" :items="item">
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
              <span>ຈັດການຂໍ້ມູນລູກຄ້າ</span>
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
                    prepend-icon="mdi-account"
                    v-model="form.name"
                    label="ຊື່"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່']"
                    :counter="50"
                  ></v-text-field>
                </v-col>
                <v-col cols="6" style="margin-top: -17px">
                  <v-text-field
                    prepend-icon="mdi-account"
                    v-model="form.lastname"
                    label=" ນາມສະກຸນ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນນາມສະກຸນ']"
                    :counter="50"
                  ></v-text-field>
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
                    prepend-icon="mdi-account"
                    v-model="form.password"
                    label="ລະຫັດ"
                    :rules="[(v) => !!v || 'ກະລຸນາປ້ອນລະຫັດຜ່ານ']"
                    :counter="20"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-card-text>

            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="red darken-1" text @click="close"> ຍົກເລີກ </v-btn>
              <v-btn color="blue darken-1" text :disabled="!valid">
                ບັນທືກ
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-form>
      <!-- design end add and edit -->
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
        value: "surname",
        //class: "red ",
      },
      {
        text: "ເພດ",
        class: "font-weight-bold red white--text",
        value: "dob",
      },
      {
        text: "ວັນເດືອນປີເກີດ",
        class: "font-weight-bold red white--text",
        value: "phone",
        //class: "red ",
      },
      {
        text: "password",
        class: "font-weight-bold red white--text",
        value: "password",
        //class: "red ",
      },
      {
        text: "",
        class: "font-weight-bold red white--text",
        value: "action",
      },
    ],
    item: [],
    form: { name: "", surname: "", dob: "", phone: "", password: "" },
    search: null,
    loading: false,
    valid: false,
    dialog: false,
  }),
  mounted() {
    this.getData();
  },
  computed: {},

  methods: {
    // getdata from database
    async getData() {
      try {
        const res = await this.$axios.get("/users");
        this.item = res.data;
      } catch (error) {
        console.error(error);
      }
    },
    async deleteActive(item) {
      this.deleteItem = Object.assign({}, item);
      this.dialogDelete = true;
    },
    async deleteConfirm() {
      await this.$axios.delete(`/supplies/${this.deleteItem.id}`);
      this.getData();
      this.dialogDelete = false;
    },
    close() {
      this.dialog = false;
      this.dialogDelete = false;
      this.$nextTick(() => {
        this.form = { name: "", surname: "", dob: "", phone: "", password: "" };
        (this.vdob = ""), (this.deleteItem = {});
        this.editedIndex = -1;
      });
    },
    editItem(item) {
      this.dialog = true;
      this.editedIndex = this.item.indexOf(item);
      this.form = { ...item };
      this.vdob = item.dob;
    },
    async save() {
      const formData = new FormData();
      formData.append("name", this.form.name);
      formData.append("surname", this.form.surname);
      formData.append("dob", this.form.vdob);
      formData.append("phone", this.form.phone);
      formData.append("password", this.form.password);

      if (this.editedIndex === -1) {
        // insert data
        try {
          await this.$axios.post("/register", formData);
          alert("ເພີ່ມຂໍ້ມູນສໍາເລັດແລ້ວ");
        } catch (error) {
          console.error(error);
        }
      } else {
        // edit data
        try {
          this.edit = "put";
          const formData = new FormData();
          formData.append("name", this.form.name);
          formData.append("image", this.file);
          formData.append("_method", this.edit);

          await this.$axios.post(`/category/${this.form.id}`, formData);
          alert("ແກ້ໄຂຂໍ້ມູນສໍາເລັດແລ້ວ");
          this.dialog = false;
        } catch (error) {
          console.error(error);
        }
        this.dialog = false;
      }
      this.clear();
      this.getdata();
    },
  },
};
</script>
  