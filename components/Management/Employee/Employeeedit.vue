<template>
  <div>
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
              <v-col cols="6" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-account"
                  v-model="name"
                  label="ຊື່"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່']"
                  :counter="50"
                ></v-text-field>
                <v-text-field
                  prepend-icon="mdi-account"
                  v-model="lastname"
                  label=" ນາມສະກຸນ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນນາມສະກຸນ']"
                  :counter="50"
                ></v-text-field>
              </v-col>
              <v-col cols="4" style="margin-top: -17px">
                <v-autocomplete
                  prepend-icon="mdi-account-supervisor-circle"
                  v-model="gender"
                  :items="getgender"
                  label="ເພດ"
                  :rules="[(v) => !!v || 'ກະລຸນາເລືອກເພດ']"
                ></v-autocomplete>
              </v-col>

              <!-- start create date using calendar -->
              <v-col cols="4" style="margin-top: -17px">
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
                    <v-btn text color="primary" @click="$refs.menu2.save(vdob)">
                      ເລືອກ
                    </v-btn>
                  </v-date-picker>
                </v-menu>
              </v-col>
              <!-- end create canlendar -->

              <v-col cols="6" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-cellphone"
                  v-model="tel"
                  label="ເບີໂທ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນເບີໂທ']"
                  :counter="50"
                ></v-text-field>
              </v-col>

              <v-col cols="4" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-map-marker"
                  v-model="address"
                  label="ທີ່ຢູ່"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນທີ່ຢູ່']"
                  :counter="50"
                ></v-text-field>
              </v-col>
              <v-col cols="4" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-account"
                  v-model="username"
                  label="ຊື່ຜູ້ໃຊ້"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ຜູ້ໃຊ້']"
                  :counter="50"
                ></v-text-field>
              </v-col>
              <v-col cols="4" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-account"
                  v-model="password"
                  label="ລະຫັດ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ຜູ້ໃຊ້']"
                  :counter="50"
                ></v-text-field>
              </v-col>

              <v-col cols="4" style="margin-top: -17px">
                <v-autocomplete
                  prepend-icon="mdi-list-status"
                  v-model="status"
                  :items="getstatus"
                  label="ສະຖານະ"
                  :rules="[(v) => !!v || 'ກະລຸນາເລືອກສະຖານະ']"
                ></v-autocomplete>
              </v-col>
              <v-col cols="12" md="6">
                <input
                  label="ເລຶອກຮູບພະນັກງານ"
                  id="pic"
                  type="file"
                  class="file-upload"
                  accept="image/*"
                  :rules="[(v) => !!v || 'image is require']"
                />
                <v-img :src="url" height="100" width="100"></v-img>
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
              :disabled="!valid"
              @click="adddata"
            >
              ເພີ່ມຂໍ້ມູນ
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-form>
  </div>
</template>
    <script>
import { mapGetters, mapActions } from "vuex";
export default {
  // from v-model
  data() {
    return {
      refreshPage: false,
      show: false,
      valid: false,
      dialog: false,
      gotoPage: 0,
      search: null,
      File: null,
      id: null,
      name: null,
      lastname: null,
      gender: null,
      address: null,
      tel: null,
      username: null,
      password: null,
      url: null,
      phone: null,
      status: null,
      vdob: null,
      dob: null,
      menu2: null,
      rules: "[(v) => !!v || 'image is require']",
      getgender: ["ຊາຍ", "ຍິງ"],
      getstatus: ["admin", "employee"],
    };
  },

  computed: {},
  methods: {
    //  start addata to database
    async adddata() {
      var data = {
        name: this.name,
        lastname: this.lastname,
        gender: this.gender,
        dob: this.vdob,
        phone: this.tel,
        address: this.address,
        username: this.username,
        password: this.password,
        status: this.status,
      };
      //   start edit data
      await this.$axios
        .put(`/employee/${this.id}`, {
          name: this.name,
          lastname: this.lastname,
          gender: this.gender,
          dob: this.vdob,
          phone: this.tel,
          address: this.address,
          username: this.username,
          password: this.password,
          status: this.status,
        })
        .then((res) => {
          alert("ເເກ້ໄຂສໍາເລັດແລ້ວ");
        });
      this.refreshPage = !this.refreshPage;
      this.cleadata();
    },
    // end edit data

    // cleadata
    cleadata() {
      this.name = "";
      this.lastname = "";
      this.gender = "";
      this.vdob = "";
      this.tel = "";
      this.address = "";
      this.username = "";
      this.password = "";
      this.status = "";
    },
  },
  //  start addata to database
};
</script>
    