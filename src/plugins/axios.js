import axios from 'axios';
const instance = axios.create({
    baseURL: import.meta.env.VITE_BASE_API
});
export default {
    install: (app, options) => {
        app.config.globalProperties.$axios = instance;
    }
};
