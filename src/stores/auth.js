import { defineStore } from 'pinia';
// import { useRouter } from 'vue-router';

export const useAuth = defineStore(`auth`, {
    state: () => {
        return {
            $router: router,
            schema: {
                login: {
                    username: 'required',
                    password: 'required'
                }
            },
            login: {
                username: null,
                password: null
            }
        };
    },
    getters: {},
    actions: {
        async onInit() {},
        async onLogin(d) {
            // console.log(this.$axios);

            const router = useRouter();
            router.push({ path: `/` });

            // window.localStorage.setItem('token', data?.data?.token || null);
            // try {
            //     let { data } = await this.$axios({
            //         url: `/login`,
            //         method: 'POST',
            //         data: d
            //     });
            //     console.log(data);
            // } catch (error) {
            //     console.error('Error : ', error);
            // }
        }
    },
    persist: true
});
