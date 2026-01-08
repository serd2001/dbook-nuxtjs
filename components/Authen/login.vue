<template>
  <div>
    <v-app>
      <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
          <v-col cols="12" md="4">
            <v-card class="elevation-0" height="500px">
              <v-row>
                <v-col>
                  <center>
                    <v-img src="/images/dbook.jpg" width="200"></v-img>
                  </center>
                  <v-card-text>
                    <h4 class="text-center mt-4">ກະລຸນາປ້ອນຂໍ້ມູນ</h4>
                    <v-form ref="form" v-model="valid" lazy-validation>
                      <v-text-field
                        v-model="form.phone"
                        label="ເບີໂທລະສັບ"
                        name="phonenumber"
                        placeholder="20XXXXXXXX"
                        prepend-icon="mdi-phone"
                        :maxlength="10"
                        color="grey darken-1"
                        :rules="[
                          (v) => !!v || 'ກະລຸນາປ້ອນເບີໂທລະສັບ',
                          (v) =>
                            Number.isInteger(Number(v)) ||
                            'ເບີໂທລະສັບຕ້ອງປ້ອນເປັນໂຕເລກເທົ່ານັ້ນ',
                          (v) =>
                            (v && v.length <= 11) ||
                            'ໝາຍເລກເບີໂທລະສັບບໍ່ໃຫ້ເກີນ 11 ຕົວ',
                        ]"
                        style="font-size: 14px"
                      />
                      <v-text-field
                        v-model="form.password"
                        label="ລະຫັດຜ່ານ"
                        placeholder="ກະລູນາປ້ອນລະຫັດຜ່ານ"
                        name="password"
                        prepend-icon="mdi-lock"
                        :type="show1 ? 'text' : 'password'"
                        color="grey darken-1"
                        :rules="[rules.required1]"
                        :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                        @click:append="show1 = !show1"
                        style="font-size: 14px"
                      />
                    </v-form>
                    <div class="text-center mt-3">
                      <v-btn
                        rounded
                        color="#D93934"
                        block
                        :disabled="!valid"
                        :loading="loading"
                        @click="login"
                        width="100px"
                      >
                        <span style="color: white">ເຂົ້າສູ່ລະບົບ</span>
                        &nbsp;

                        <v-icon style="color: white"> mdi-key </v-icon>
                        <!-- <template v-slot:loader>
                            <span color="#C62828">ກຳລັງກວດສອບສິດ...</span>
                          </template> -->
                      </v-btn>
                      <h3
                        id="msg-alert-wrong"
                        class="text-center"
                        style="
                          margin-bottom: 1rem;
                          font-weight: lighter;
                          font-size: 12px;
                          color: rgb(254, 120, 120);
                        "
                      ></h3>
                    </div>
                  </v-card-text>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-app>
  </div>
</template>
  
<script>
// window.onload = function () {
//   document.getElementById('msg-alert-wrong').style.opacity = 0
// }
//import { mapGetters, mapActions } from "vuex";
export default {
  name: "Login",
  data() {
    return {
      valid: false,
      step: "1",
      form: {},
      show1: false,
      show2: false,
      show3: false,
      loading: false,

      rules: {
        numberRules: (v) => /.+@.+/.test(v) || "ກະລຸນາປ້ອນໝາຍເລກເບີໂທລະສັບ",
        required: (v) => !!v || "ກະລຸນາປ້ອນຂໍ້ມູນ",
        checkPass: (v) => v == this.regisPassword || "ລະຫັດຜ່ານບໍ່ຄືກັນ",
        required: (v) => (v && v.length >= 6) || "ເບີຕ້ອງເທົ່າກັບ10ໂຕ",
        required1: (v) => !!v || "ກະລຸນາປ້ອນຂໍ້ມູນ",
      },
    };
  },
  props: {
    source: String,
  },
  methods: {
    async login() {
      // alert("bf b")
      await this.$axios
        .post("/loginn", this.form)
        .then((res) => {
          // alert(JSON.stringify(res.data.data));
          this.$cookies.set("token", res.data.data.token);
          if (
            res.data.data.status == "Admin" ||
            res.data.data.status == "admin"
          ) {
            this.$cookies.set("name", res.data.data.name);
            this.$cookies.set("id", res.data.data.id);
            this.$cookies.set("status", res.data.data.status);
            // this.$cookies.set('name',res.data.data.name)
            this.$router.push("/dbook/Main");
          } else {
            this.$cookies.set("name", res.data.data.name);
            this.$cookies.set("id", res.data.data.id);
            this.$cookies.set("status", res.data.data.status);
            // this.$cookies.set('name',res.data.data.name)
            this.$router.push("/dbook/Main");
          }
        })
        .catch((err) => {
          alert(err);
        });
    },
  },
};
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Lao&display=swap");
* {
  font-family: "Noto Sans Lao" !important;
}
</style>