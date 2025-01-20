import axios from 'axios';
import { createPinia } from 'pinia';
import { createPersistedState } from 'pinia-plugin-persistedstate';
// import { useRoute, useRouter } from 'vue-router';

const instance = axios.create({
    baseURL: import.meta.env.VITE_BASE_API
});

// const route = useRoute();

// const router = useRouter();

const pinia = createPinia();

pinia.use(
    ({ store }) => {
        store.$axios = instance;
        // store.$route = route;
        // store.$router = router;
    },
    createPersistedState({ auto: true })
);

// pinia.use(SecretPiniaPlugin);

export default {
    install: (app, options) => {
        // app.use(pinia);
        // pinia.use(({ store }) => {
        //     store.$axios = app.config.globalProperties.$axios;

        //     // createPersistedState({
        //     //     auto: true
        //     // });
        // });
        app.use(pinia);
    }
};
