import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";
export default {
  install: (app) => {
    const options = {
      // You can set your default options here
    };
    app.use(Toast, options);
  },
};
