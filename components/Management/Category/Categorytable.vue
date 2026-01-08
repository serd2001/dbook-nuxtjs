<template>
  <div>
    <v-row style="margin: auto; text-align: center" class="mt-10">
      <v-col cols="12" sm="2" style="padding-top: 20px">
        <h4>ໝວດໝູ່ປື້ມ</h4>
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
          ເພີ່ມໝວດໝູ່ປື້ມ
        </v-btn>
      </v-col>
    </v-row>
    <v-data-table
      :headers="Headers"
      :items="item"
      :search="search"
      :items-per-page="10"
    >
      <!-- Template for index column -->
      <template #[`item.idx`]="{ index }">
        <div>{{ index + 1 }}</div>
      </template>

      <!-- Template for action column -->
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
    <!-- Add and Edit Dialog -->
    <v-dialog v-model="dialog" max-width="500" persistent>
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
          <span>{{ formTitle }}</span>
        </v-card-title>
        <v-card-text>
          <v-card
            @dblclick="upload"
            width="150"
            height="150"
            class="justify-center mt-2 mx-auto"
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
          <!-- <v-row class="justify-center" no-gutters>
         <v-btn color="primary" text @click="upload"
              ><v-icon> mdi-tray-arrow-up </v-icon></v-btn 
            >
          </v-row> -->
          <v-row>
            <v-col cols="10" style="margin-top: 1rem; margin-bottom: 0rem">
              <h4>
                <span class="span firstOverlayLine"></span>
                <div style="margin-top: -17px">&nbsp;&nbsp; &nbsp;</div>
              </h4>
            </v-col>
            <v-col cols="12" style="margin-top: -17px">
              <v-text-field
                prepend-icon="mdi-format-list-group-plus"
                label="ໝວດໝູ່"
                v-model="form.name"
                :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ໝວດໝູ່']"
                dense
                outlined
              ></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error" @click="close">ຍົກເລີກ</v-btn>
          <v-btn color="primary" @click="save">ຕົກລົງ</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Confirmation Dialog -->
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
          <v-btn color="primary" @click="deleteConfirm" text>ຕົກລົງ</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      Headers: [
        {
          text: "ລຳດັບ",
          class: "font-weight-bold red white--text",
          value: "idx",
        },
        {
          text: "ຊື່ໝວດໝູ່",
          class: "font-weight-bold red white--text",
          value: "name",
        },
        {
          text: "",
          class: "font-weight-bold red white--text",
          value: "action",
        },
      ],
      employees: {
        profile: "",
      },
      imageRules: [(v) => !!v || "Image is required"],
      dialog: false,
      editedIndex: -1,
      deleteItem: {},
      dialogDelete: false,
      form: { name: "", image: null },
      search: null,
      item: [],
      url: "",
      file: "",
      edit: "",
    };
  },
  mounted() {
    this.getdata();
  },
  computed: {
    formTitle() {
      return this.editedIndex === -1 ? "ເພີ່ມໝວດໝູ່ປື້ມ" : "ແກ້ໄຂໝວດໝູ່ປື້ມ";
    },
  },
  methods: {
    async getdata() {
      try {
        const res = await this.$axios.get("/category");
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
      await this.$axios.delete(`/category/${this.deleteItem.id}`);
      this.getdata();
      this.dialogDelete = false;
    },
    // get data to dialog
    editItem(item) {
      this.dialog = true;
      this.editedIndex = this.item.indexOf(item);
      this.form = { ...item };
      this.file = this.form.image_url;
      this.url = this.form.image_url;
    },
    close() {
      this.dialog = false;
      this.dialogDelete = false;
      this.$nextTick(() => {
        this.form = { name: "", image: null };
        this.deleteItem = {};
        this.editedIndex = -1;
      });
    },
    async save() {
      const formData = new FormData();
      formData.append("name", this.form.name);
      formData.append("image", this.file);

      if (this.editedIndex === -1) {
        // insert data
        try {
          await this.$axios.post("/category", formData);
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
    clear() {
      this.form = "";
      this.file = "";
    },
  },
};
</script>
