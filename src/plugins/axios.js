import axios from "axios";
const instance = axios.create({
  baseURL:
    import.meta.env.VITE_BASE_API || "https://admin-node-rho.vercel.app/api",
});
export default {
  install: (app, options) => {
    app.config.globalProperties.$axios = instance;
  },
};
