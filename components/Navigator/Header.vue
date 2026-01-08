<template>
  <div>
    <v-app-bar
      :clipped-left="clipped"
      fixed
      app
      rounded
      elevation="0"
      style="
        background-color: #fafafa;
        border-bottom: 5px solid #ef5350;
        height: 95px;
        z-index: 5;
      "
    >
      <v-app-bar-nav-icon
        @click.stop="drawer = !drawer"
        style="color: red; top: 30%"
      />
      <v-toolbar-title style="color: red">
        <br />
        <v-img src="/images/dbook.jpg" width="80" />
      </v-toolbar-title>
      <v-spacer />
    </v-app-bar>
    <!----- ທາງຂ້າງ-->
    <v-navigation-drawer
      v-model="drawer"
      :clipped="clipped"
      fixed
      app
      style="top: 90px"
    >
      <v-list shaped>
        <v-container>
          <v-list-item-group color="#EF5350">
            <v-list-item style="font-size: 16px" to="/dbook/Main" router exact>
              <v-list-item-action>
                <v-icon style="color: #c62828">mdi-home</v-icon>
              </v-list-item-action>

              <v-list-item-content align="left"> ໜ້າຫຼັກ </v-list-item-content>
            </v-list-item>
            <div
              v-if="
                $cookies.get('status') == 'admin' ||
                $cookies.get('status') == 'Admin'
              "
            >
              <v-list-item
                style="font-size: 16px"
                to="/Management/ManageEmployee"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e"
                    >mdi-account-circle-outline</v-icon
                  >
                </v-list-item-action>

                <v-list-item-content align="left">
                  ຈັດການຂໍ້ມູນພະນັກງານ
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                style="font-size: 16px"
                to="/Management/ManageCategory"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-group</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ຈັດການຂໍ້ມູນໝວດໝູ່ປື້ມ
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                style="font-size: 16px"
                to="/Management/ManageBook"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-book</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ຈັດການຂໍ້ມູນປື້ມ
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                style="font-size: 16px"
                to="/Management/ManageCustomer"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-face-agent</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ຈັດການຂໍ້ມູນລູກຄ້າ
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                style="font-size: 16px"
                to="/Management/ManageSupply"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-charity</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ຈັດການຂໍ້ມູນຜູ້ສະໜອງ
                </v-list-item-content>
              </v-list-item>
            </div>
            <v-divider
              style="margin-top: 10px; margin-bottom: 10px"
            ></v-divider>
            <div style="font-weight: bolder; display: flex; color: black">
              <span class="span firstOverlayLine"></span>
              <v-icon style="color: #e0271a">mdi-order-bool-ascending</v-icon>
              &nbsp;&nbsp;ສັ່ງຊື້້ແລະນໍາປື້ມເຂົ້າ
            </div>
            <v-list-item
              style="font-size: 16px"
              to="/OrderandImPorts/OrderBook"
              router
              exact
              v-if="
                $cookies.get('status') == 'admin' ||
                $cookies.get('status') == 'Admin'
              "
            >
              <v-list-item-action>
                <v-icon style="color: #234f1e">mdi-truck-fast-outline</v-icon>
              </v-list-item-action>

              <v-list-item-content align="left">
                ສັ່ງຊື້້ປື້ມ
              </v-list-item-content>
            </v-list-item>
            <v-list-item
              style="font-size: 16px"
              to="/ImPort/ImportBook"
              router
              exact
            >
              <v-list-item-action>
                <v-icon style="color: #234f1e">mdi-truck-plus-outline</v-icon>
              </v-list-item-action>

              <v-list-item-content align="left">
                ນໍາປື້ມເຂົ້າ
              </v-list-item-content>
            </v-list-item>
            <div>
              <v-divider
                style="margin-top: 10px; margin-bottom: 10px"
              ></v-divider>

              <div style="font-weight: bolder; display: flex; color: black">
                <span class="span firstOverlayLine"></span>
                <v-icon style="color: #e0271a">mdi-face-agent</v-icon>
                &nbsp;&nbsp;ຂາຍ
              </div>

              <v-list-item
                style="font-size: 16px"
                to="/SaleandBooking/Sale"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e"
                    >mdi-order-bool-descending-variant</v-icon
                  >
                </v-list-item-action>

                <v-list-item-content align="left">
                  ຮັບລາຍການຊື້ປື້ມ
                </v-list-item-content>
              </v-list-item>
            </div>
            <v-divider
              style="margin-top: 10px; margin-bottom: 10px"
            ></v-divider>
            <div
              v-if="
                $cookies.get('status') == 'admin' ||
                $cookies.get('status') == 'Admin'
              "
            >
              <div style="font-weight: bolder; display: flex; color: black">
                <span class="span firstOverlayLine"></span>
                <v-icon style="color: #e0271a">mdi-chart-areaspline</v-icon>
                &nbsp;&nbsp;ລາຍງານ
              </div>
              <v-list-item
                style="font-size: 16px"
                to="/Report/ReportUser"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-finance</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ລາຍງານລົງທະບຽນ
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                style="font-size: 16px"
                to="/Report/ReportOrder"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-finance</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ລາຍງານສັ່ງຊື້ປື້ມ
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                style="font-size: 16px"
                to="/Report/ReportImport"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-finance</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ລາຍງານນໍາປື້ມເຂົ້າ
                </v-list-item-content>
              </v-list-item>

              <v-list-item
                style="font-size: 16px"
                to="/Report/ReportSale"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-finance</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ລາຍງານຂາຍປື້ມ
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                style="font-size: 16px"
                to="/Report/ReportTopsale"
                router
                exact
              >
                <v-list-item-action>
                  <v-icon style="color: #234f1e">mdi-finance</v-icon>
                </v-list-item-action>

                <v-list-item-content align="left">
                  ລາຍງານປື້ມຂາຍດີ
                </v-list-item-content>
              </v-list-item>
            </div>
          </v-list-item-group>
        </v-container>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<style scoped>
.responesive {
  /* Add shadows to create the "card" effect */
  overflow-y: scroll;
  /* height: 90%; */
  height: 400px;
}
</style>
<script>
import { mapGetters, mapActions } from "vuex";
export default {
  name: "Header",
  data() {
    return {
      menu: false,
      clipped: true,
      drawer: true,
      fixed: true,
    };
  },
  computed: {},
  mounted() {
    //alert(this.$cookies.get("status"));
  },
  methods: {},
};
</script>