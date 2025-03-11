import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import axios from "@/plugins/axios";
import pinia from "@/plugins/pinia";
// import socket from "@/plugins/socket";
import veeValidate from "@/plugins/veeValidate";
import autoAnimate from "./plugins/autoAnimate";
import sweetAlert from "./plugins/sweetAlert";
import vueMultiselect from "./plugins/vueMultiselect";
import flatPickr from "./plugins/flatPickr";
import swiper from "./plugins/swiper";
import Aura from "@primevue/themes/aura";
import PrimeVue from "primevue/config";
import ConfirmationService from "primevue/confirmationservice";
import ToastService from "primevue/toastservice";
import apexChart from "@/plugins/apexCharts";

import "@/assets/styles.scss";
import "@/assets/tailwind.css";
// import "../src/assets/styles.scss";
// import "../src/assets/styles.scss";

const app = createApp(App);

app.use(router);
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: ".app-dark",
    },
  },
});
app.use(ToastService);
app.use(ConfirmationService);
app.use(axios);
// app.use(socket);
app.use(pinia);
app.use(veeValidate);
app.use(autoAnimate);
app.use(sweetAlert);
app.use(vueMultiselect);
app.use(flatPickr);
app.use(swiper);
app.use(apexChart);
app.mount("#app");

document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("app-loading");
  if (loader) {
    loader.style.display = "none"; // Hide the loading screen
  }
});
