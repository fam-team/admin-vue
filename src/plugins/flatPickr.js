import flatPickr from "vue-flatpickr-component";
// import "flatpickr/dist/flatpickr.css";
import "flatpickr/dist/themes/material_green.css";

export default {
  install: (app, options) => {
    app.component("flat-pickr", flatPickr);
  },
};
