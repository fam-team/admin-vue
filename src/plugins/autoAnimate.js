import { autoAnimatePlugin } from "@formkit/auto-animate/vue";

export default {
  install: (app) => {
    app.use(autoAnimatePlugin, { duration: 2000 });
  },
};
