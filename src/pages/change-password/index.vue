<template>
  <div class="min:h-full max:w-screen flex">
    <div
      class="w-full h-screen bg-no-repeat bg-cover bg-center bg-fixed rounded-lg flex justify-center items-center"
      :style="{ backgroundImage: `url(${image_url})` }"
    >
      <div class="w-3/6 shadow-2xl rounded-3xl px-6 py-10">
        <div class="text-3xl font-bold w-full text-center text-white pt-4 pb-6">
          Set your new password
        </div>

        <div class="text-white text-center mb-6">
          Once your password has been changed, you will redirect to login page
          and then you should login again to continue.
        </div>

        <v-form @submit="onChangePassword">
          <div class="flex flex-col gap-8">
            <IftaLabel>
              <v-field
                name="password"
                v-slot="{ value, handleChange, errors }"
                :rules="{ required: true, min: 8, max: 8 }"
              >
                <Password
                  id="password"
                  name="password"
                  v-model="changePassword.password"
                  :modelValue="value"
                  @update:modelValue="handleChange"
                  :class="'w-full'"
                  :inputClass="'w-full'"
                  :feedback="false"
                />
                <label for="password">New Password</label>

                <v-message
                  name="password"
                  as="span"
                  class="text-sm text-red-600"
                  >{{ errors[0] }}</v-message
                >
              </v-field>
            </IftaLabel>

            <IftaLabel>
              <v-field
                name="Confirm Password"
                v-slot="{ value, handleChange, errors }"
                :rules="{ required: true, min: 8, max: 8 }"
              >
                <Password
                  id="confirmPassword"
                  name="confirmPassword"
                  v-model="changePassword.confirmPassword"
                  :modelValue="value"
                  @update:modelValue="handleChange"
                  :class="'w-full'"
                  :inputClass="'w-full'"
                  :feedback="false"
                />
                <label for="password">Confirm Password</label>

                <v-message
                  name="Confirm Password"
                  as="span"
                  class="text-sm text-red-600"
                  >{{ errors[0] }}</v-message
                >
              </v-field>
            </IftaLabel>
          </div>

          <Button
            label="Reset Password"
            :class="'!mt-8 w-full'"
            type="submit"
            rounded
          />
        </v-form>
        <!-- 
        <div class="text-sm text-center py-6">
          Don't have an account?
          <router-link :to="'/auth/login'" :class="'font-bold'"
            >signup</router-link
          >
        </div> -->
      </div>
      <!-- <div class="w-1/2 h-screen flex justify-center items-center">
      </div> -->
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
export default {
  setup() {
    const image_url = ref("/images/change-password.png");
    return { image_url };
  },
  data() {
    return {
      changePassword: {
        password: null,
        confirmPassword: null,
      },
    };
  },
  methods: {
    async onChangePassword() {
      try {
        let { data } = await this.$axios({
          url: `/change-password`,
          method: "POST",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: { password: this.changePassword.confirmPassword },
        });
        console.log(data);
        window.localStorage.clear();
        this.$router.push({ path: `/login` });
      } catch (error) {
        console.error("Error : ", error);
      }
    },
  },
};
</script>

<style lang="scss" scoped></style>
