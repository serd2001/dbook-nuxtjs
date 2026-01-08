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
              <v-col cols="4" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-identifier"
                  v-model="ISBN"
                  label="ລະຫັດISBN"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນລະຫັດISBN']"
                  :counter="15"
                ></v-text-field>
              </v-col>
              <v-col cols="6" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-book"
                  v-model="name"
                  label="ຊື່ປື້ມ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ປື້ມ']"
                  :counter="50"
                ></v-text-field>
              </v-col>
              <v-col cols="4" style="margin-top: -17px">
                <v-autocomplete
                  prepend-icon="mdi-book-plus-outline"
                  v-model="category_id"
                  label="ໝວດໝູ່"
                  :rules="[(v) => !!v || 'ກະລຸນາເລືອກໝວດໝູ່']"
                ></v-autocomplete>
              </v-col>
              <v-col cols="6" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-account-check"
                  v-model="author"
                  label="ຜູ້ຂຽນປື້ມ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ຜູ້ຂຽນປື້ມ']"
                  :counter="50"
                ></v-text-field>
              </v-col>

              <v-col cols="4" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-format-list-numbered-rtl"
                  v-model="quantity"
                  label="ຈໍານວນ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຈໍານວນ']"
                  :counter="15"
                ></v-text-field>
              </v-col>
              <v-col cols="4" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-account"
                  v-model="order_price"
                  label="ລາຄາຊື້"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນລາຄາຊື້']"
                  :counter="20"
                ></v-text-field>
              </v-col>
              <v-col cols="4" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-account"
                  v-model="sale_price"
                  label="ລາຄາຂາຍ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນລາຄາຂາຍ']"
                  :counter="20"
                ></v-text-field>
              </v-col>
              <v-col 
              display: flex
             justify-content: center
              align-items:center cols="6">
                <v-img src="/path/to/default-image.jpg"></v-img>
              </v-col>
            </v-row>
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="red darken-1" text @click="dialog = false">
              ຍົກເລີກ
            </v-btn>
            <v-btn color="blue darken-1" text :disabled="!valid">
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
  data() {
    return {
      show: false,
      valid: false,
      dialog: false,
      gotoPage: 0,
      search: null,
      id: null,
      name: null,
    };
  },
  computed: {},
  methods: {},
};
</script>

<style>
.image-col {
  /* Your custom styles for the image column */
  /* For example: */
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>