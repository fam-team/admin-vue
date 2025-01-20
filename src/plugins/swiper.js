import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";

export default {
  install: (app, options) => {
    app.component("swiper", Swiper);
    app.component("swiper-slide", SwiperSlide);
  },
};
