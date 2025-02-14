<template>
  <div class="grid grid-cols-1 gap-6">
    <div class="w-full flex justify-between items-center mb-2">
      <div class="font-bold text-primary text-2xl">Profile</div>
      <Button
        label="Go to dashboard"
        size="small"
        @click="$router.push({ path: `/` })"
      />
    </div>

    <div class="card shadow-md rounded-lg p-6">
      <div class="grid grid-cols-4">
        <div class="col-span-3 flex gap-6 !relative">
          <Image
            :src="imageURL ? `${imageURL}` : `/images/user-default-profile.jpg`"
            :class="'border !border-gray-200 rounded-lg !shadow-xl !relative'"
            :imageClass="'w-[12rem] h-[12rem] !shadow-xl rounded-xl border !border-gray-200 cursor-pointer'"
          />
          <span
            @click="$refs.profile.click()"
            class="absolute left-0 bottom-0 w-8 h-8 bg-gray-200 cursor-pointer rounded-xl font-bold text-2xl flex justify-center items-center pi p-fw pi-camera"
          ></span>
          <input
            type="file"
            name="profile"
            ref="profile"
            class="hidden"
            id="profile"
            @change="onUploadProfilePic($event)"
          />
          <!-- <div class="relative">
          </div> -->

          <div class="flex flex-col justify-between gap-2">
            <div class="flex flex-col gap-2">
              <div class="text-black-500 font-bold text-lg">
                {{ user?.fullname || "User" }}
              </div>
              <div class="text-xs text-200">{{ user.role.toUpperCase() }}</div>
            </div>

            <div class="flex flex-col gap-4">
              <div class="flex gap-2 items-center">
                <span class="pi pi-phone text-primary font-bold"></span>
                <span class="text-sm">{{
                  user.phoneNumber ? `+91 ${user.phoneNumber}` : "-"
                }}</span>
              </div>

              <div class="flex gap-2 items-center">
                <span class="pi pi-at text-primary font-bold"></span>
                <span>{{ user.username || "-" }}</span>
              </div>

              <div class="flex gap-2 items-center">
                <span class="pi pi-home text-primary font-bold"></span>
                <span class="text-sm">{{ user.address }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="">
          <div class="flex gap-4 w-full justify-end">
            <Button label="Call" icon="pi pi-phone" size="small" />
            <Button
              label="Edit"
              icon="pi pi-pencil"
              size="small"
              @click="modals.editProfile = true"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="card shadow-md p-8 rounded-xl" v-if="myTeams.length">
      <div class="text-primary font-bold text-lg mb-6">
        My Teams <span>{{ `(${myTeams.length})` }}</span>
      </div>
      <div
        class="card border border-separate py-4 flex items-center justify-between cursor-pointer shadow-md"
        v-for="team in myTeams"
        :key="team._id"
      >
        <div class="flex flex-row items-center gap-4">
          <Image src="/icons/stars-icons.png" width="30" />
          <div class="font-bold text-300">{{ team.team.name }}</div>
        </div>
        <Tag
          icon="pi pi-fw pi-star-fill"
          severity="info"
          value="Primary Team"
          v-if="user?.primaryTeam == team?.team?._id"
        />
      </div>
    </div>

    <Dialog
      :visible="modals.editProfile"
      modal
      :header="'Edit my profile'"
      :style="{ width: '40rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :draggable="false"
      :closable="false"
    >
      <div class="flex flex-col gap-4">
        <!-- <div class="text-sm">Select one or more leads to this team</div> -->
        <v-form ref="usersForm" :autoComplete="'off'" @submit="onHandleSubmit">
          <div class="flex flex-col gap-4">
            <IftaLabel>
              <v-field
                name="Full Name"
                v-slot="{ value, handleChange, errors }"
                :rules="{ required: true }"
              >
                <InputText
                  id="fullname"
                  name="fullname"
                  v-model="user.fullname"
                  :modelValue="value"
                  @update:modelValue="handleChange"
                  :class="'w-full'"
                />
                <label for="fullname">Name</label>

                <v-message
                  name="Full Name"
                  as="span"
                  class="text-sm text-red-600"
                  >{{ errors[0] }}</v-message
                >
              </v-field>
            </IftaLabel>

            <IftaLabel>
              <Textarea
                id="address"
                v-model="user.address"
                cols="30"
                style="resize: none; width: 100% !important"
              />
              <label for="address">Address</label>
            </IftaLabel>

            <v-field
              name="Phone Number"
              v-slot="{ value, handleChange, errors }"
              :rules="{ required: true, min: 10, max: 10 }"
            >
              <IftaLabel>
                <InputNumber
                  :class="'w-full'"
                  v-model="user.phoneNumber"
                  :useGrouping="false"
                  fluid
                  :modelValue="value"
                  @update:modelValue="handleChange"
                  inputId="Phone Number"
                />
                <label for="Phone Number">Phone Number (WhatsApp)</label>
              </IftaLabel>

              <v-message
                name="Phone Number"
                as="span"
                class="text-sm text-red-600"
                >{{ errors[0] }}</v-message
              >
            </v-field>

            <div class="flex gap-4">
              <label for="" class="text-sm font-bold">Gender</label>

              <div class="flex gap-6">
                <div class="flex items-center gap-2">
                  <RadioButton
                    v-model="user.gender"
                    inputId="Male"
                    name="gender"
                    value="Male"
                  />
                  <label for="Male">Male</label>
                </div>

                <div class="flex items-center gap-2">
                  <RadioButton
                    v-model="user.gender"
                    inputId="Female"
                    name="gender"
                    value="Female"
                  />
                  <label for="Female">Female</label>
                </div>
              </div>
            </div>

            <v-field
              name="Team"
              v-slot="{ value, handleChange, errors }"
              :rules="{ required: true }"
            >
              <FloatLabel class="w-full" variant="in">
                <Select
                  id="in_label"
                  v-model="user.primaryTeam"
                  :options="myTeams"
                  :optionLabel="'team.name'"
                  :optionValue="'team._id'"
                  filter
                  :maxSelectedLabels="3"
                  class="w-full"
                  :modelValue="value"
                  @update:modelValue="handleChange"
                />
                <label for="in_label">Primary Team</label>
              </FloatLabel>
              <v-message name="Team" as="span" class="text-sm text-red-600">
                {{ errors[0] }}
              </v-message>
            </v-field>

            <div class="flex gap-4 items-center">
              <div class="font-bold text-sm w-[8rem]">Date of birth</div>
              <DatePicker v-model="user.dob" :class="'w-full'" />
            </div>
          </div>
        </v-form>
      </div>

      <template #footer>
        <div class="flex gap-6">
          <Button
            label="Close"
            rounded
            severity="secondary"
            :class="'!text-sm !px-8'"
            @click="modals.editProfile = false"
          />
          <Button
            label="Update"
            @click="onUpdateProfile()"
            rounded
            :class="'!text-sm !px-8'"
            :loading="loading.editProfile"
          />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script>
import { useUser } from "@/stores/user";
import { storeToRefs } from "pinia";
import { ref, reactive } from "vue";

export default {
  setup() {
    let userStore = useUser();

    let modals = reactive({
      editProfile: false,
      profilePic: false,
    });

    let loading = reactive({
      editProfile: false,
    });

    let profilePhoto = reactive({});

    const profile = ref(null);

    let { user, myTeams } = storeToRefs(userStore);

    return { user, myTeams, modals, loading, userStore, profile, profilePhoto };
  },
  data() {
    return {
      imageURL: null,
    };
  },
  methods: {
    async onUpdateProfile() {
      this.loading.editProfile = true;
      try {
        let { data } = await this.$axios({
          url: `/update-my-profile`,
          method: "POST",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: {
            fullname: this.user.fullname,
            address: this.user.address,
            phoneNumber: this.user.phoneNumber,
            dob: this.user.dob,
            gender: this.user.gender,
            primaryTeam: this.user.primaryTeam,
          },
        });
        this.loading.editProfile = false;
        await this.userStore.getMe();
        this.modals.editProfile = false;
        this.$toast.add({
          severity: "success",
          summary: "Profile updated",
          detail: "Your profile has been updated successfully.",
          life: 3000,
        });
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onUploadProfilePic(event) {
      try {
        let file = event.target.files[0];
        const formData = new FormData();
        formData.append("file", file);
        let { data } = this.$axios.post(`/my-profile-photo`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });

        await this.getMyProfile();
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async getMyProfile() {
      try {
        let { data } = await this.$axios({
          url: `/my-profile-photo`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.profilePhoto = { ...data.data };
        this.imageURL = this.createImageFromBase64(this.profilePhoto.image);
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    createImageFromBase64(base64) {
      const blob = this.base64ToBlob(base64, "image/png");
      return URL.createObjectURL(blob);
    },
    base64ToBlob(base64, mimeType = "application/octet-stream") {
      const byteCharacters = atob(base64.split(",")[1]);
      const byteArrays = [];

      for (let i = 0; i < byteCharacters.length; i++) {
        byteArrays.push(byteCharacters.charCodeAt(i));
      }

      return new Blob([new Uint8Array(byteArrays)], { type: mimeType });
    },
  },
  async mounted() {
    // console.table(this.myTeams);
    await this.getMyProfile();
  },
};
</script>

<style scoped></style>
