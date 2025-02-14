<template>
  <div class="min:h-screen max:w-screen flex">
    <div
      class="w-1/2 h-screen bg-no-repeat bg-cover bg-center bg-fixed"
      :style="{ backgroundImage: `url(${image_url})` }"
    ></div>
    <div class="w-1/2 h-screen flex justify-center items-center">
      <div class="w-3/5 shadow-xl border rounded-3xl px-6 py-10">
        <div class="flex justify-center">
          <Image
            src="/logo-white.png"
            width="120"
            :imageClass="'rounded-xl border shadow-md'"
          />
        </div>
        <div
          class="text-lg font-bold w-full text-center pt-4 pb-6 text-primary"
        >
          Login to your account
        </div>

        <v-form :validation-schema="schema.login" @submit="onLogin">
          <div class="flex flex-col gap-8">
            <IftaLabel>
              <v-field name="username" v-slot="{ value, handleChange, errors }">
                <InputText
                  id="username"
                  name="username"
                  v-model="login.username"
                  :modelValue="value"
                  @update:modelValue="handleChange"
                  :class="'w-full'"
                />
                <label for="username">User Name</label>

                <v-message
                  name="username"
                  as="span"
                  class="text-sm text-red-600"
                  >{{ errors[0] }}</v-message
                >
              </v-field>
            </IftaLabel>

            <IftaLabel>
              <v-field name="password" v-slot="{ value, handleChange, errors }">
                <Password
                  id="password"
                  name="password"
                  v-model="login.password"
                  :modelValue="value"
                  @update:modelValue="handleChange"
                  :class="'w-full'"
                  :inputClass="'w-full'"
                />
                <label for="password">Password</label>

                <v-message
                  name="password"
                  as="span"
                  class="text-sm text-red-600"
                  >{{ errors[0] }}</v-message
                >
              </v-field>
            </IftaLabel>
          </div>

          <Button
            label="Login"
            :class="'!mt-8 w-full'"
            :loading="loading.login"
            type="submit"
            rounded
          />
        </v-form>

        <!-- <div class="text-sm text-center py-6">
          Don't have an account?
          <router-link :to="'/auth/login'" :class="'font-bold'"
            >signup</router-link
          >
        </div> -->
      </div>
    </div>
  </div>
</template>

<script>
// import { useAuth } from '@/stores/auth.js';
// import { storeToRefs } from 'pinia';
// import { getCurrentInstance, onMounted, ref } from 'vue';
// import { useRouter } from 'vue-router';
// const image_url = ref('/images/login-hero.png');
// const authStore = useAuth();
// const { schema, login } = storeToRefs(authStore);
// const { proxy } = getCurrentInstance();
// const globalProperty = proxy?.$axios;
// const router = useRouter();

// // const axios = inject('axios');

// onMounted(() => {
//     console.log(globalProperty);
//     authStore.onInit({ router });
// });
// TODO import "vidstack/bundle";
import { ref } from "vue";
export default {
  setup() {
    const image_url = ref("/images/login-hero.png");
    return { image_url };
  },
  data() {
    return {
      schema: {
        login: {
          username: "required",
          password: "required",
        },
      },
      login: {
        username: null,
        password: null,
      },
      loading: {
        login: false,
      },
    };
  },
  methods: {
    async onLogin() {
      this.loading.login = true;
      try {
        let { data } = await this.$axios({
          url: `/login`,
          method: "POST",
          data: { ...this.login },
        });
        window.localStorage.setItem("token", data?.data?.token || null);
        window.localStorage.setItem(
          "expiration",
          Math.floor(new Date().getTime() + 120 * 60000)
        );
        return this.$router.push({ path: `/` });
      } catch (error) {
        this.$toast.add({
          severity: "error",
          summary: "Authentication Failed",
          detail:
            "Invalid email or password please ensure your credentials are correct.",
          life: 3000,
        });
        console.error("Error : ", error);
      } finally {
        this.loading.login = false;
      }
    },
  },
  mounted() {
    console.log(this.$socket);
  },
};
</script>

<style scoped></style>
