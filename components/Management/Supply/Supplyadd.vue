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
                  label="ຊື່ຜູ້ສະໝອງ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນຊື່ຜູ້ສະໝອງ']"
                  :counter="15"
                ></v-text-field>
              </v-col>
              <v-col cols="6" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-phone"
                  label="ເບີໂທ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນເບີໂທ']"
                  :counter="15"
                ></v-text-field>
              </v-col>
              <v-col cols="6" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-email"
                  label="ອີເມວ"
                  :rules="[(v) => !!v || 'ກະລຸນາປ້ອນອີເມວ']"
                  :counter="15"
                ></v-text-field>
              </v-col>
              <v-col cols="6" style="margin-top: -17px">
                <v-text-field
                  prepend-icon="mdi-map-marker-outline"
                  label="ທີ່ຢູ່"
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