<script setup>
import {
  computed,
  ref,
  watch,
  getCurrentInstance,
  onMounted,
  reactive,
  onUnmounted,
} from "vue";
import { useUser } from "@/stores/user";
import { storeToRefs } from "pinia";
const { proxy } = getCurrentInstance();
const $socket = proxy?.$socket;
import { useLayout } from "@/layout/composables/layout";
// import AppFooter from "./AppFooter.vue";
import AppSidebar from "./AppSidebar.vue";
import AppTopbar from "./AppTopbar.vue";

const userStore = useUser();

const modals = reactive({ team: false });

const { isPrimaryTeamRequire, primaryTeam, myRole, myTeams, user } =
  storeToRefs(userStore);

const { layoutConfig, layoutState, isSidebarActive } = useLayout();

const outsideClickListener = ref(null);

const onPrimaryTeamBtn = ref(null);

watch(isSidebarActive, (newVal) => {
  if (newVal) {
    bindOutsideClickListener();
  } else {
    unbindOutsideClickListener();
  }
});

watch(
  isPrimaryTeamRequire,
  (newValue) => {
    if (!newValue) {
      if (!modals.team) {
        modals.team = false;
      } else {
        modals.team = true;
      }
    } else {
      modals.team = true;

      // console.log("isPrimaryTeamRequired : ", newValue);
    }
  },
  { immediate: true }
);

const containerClass = computed(() => {
  return {
    "layout-overlay": layoutConfig.menuMode === "overlay",
    "layout-static": layoutConfig.menuMode === "static",
    "layout-static-inactive":
      layoutState.staticMenuDesktopInactive &&
      layoutConfig.menuMode === "static",
    "layout-overlay-active": layoutState.overlayMenuActive,
    "layout-mobile-active": layoutState.staticMenuMobileActive,
  };
});

function bindOutsideClickListener() {
  if (!outsideClickListener.value) {
    outsideClickListener.value = (event) => {
      if (isOutsideClicked(event)) {
        layoutState.overlayMenuActive = false;
        layoutState.staticMenuMobileActive = false;
        layoutState.menuHoverActive = false;
      }
    };
    document.addEventListener("click", outsideClickListener.value);
  }
}

function unbindOutsideClickListener() {
  if (outsideClickListener.value) {
    document.removeEventListener("click", outsideClickListener);
    outsideClickListener.value = null;
  }
}

function isOutsideClicked(event) {
  const sidebarEl = document.querySelector(".layout-sidebar");
  const topbarEl = document.querySelector(".layout-menu-button");

  return !(
    sidebarEl.isSameNode(event.target) ||
    sidebarEl.contains(event.target) ||
    topbarEl.isSameNode(event.target) ||
    topbarEl.contains(event.target)
  );
}

const onClickTeamBtn = (event) => {
  let btn = document.getElementById("onPrimaryTeamBtn");
  btn.click();
};

const onlineInterval = ref(null);

onMounted(() => {
  onlineInterval.value = setInterval(() => {
    // console.log(user.value._id);
    $socket.emit("isOnline", {
      isOnline: window.navigator.onLine,
      _id: user.value._id,
    });

    $socket.on("onlineUsers");
  }, 3000);
  // setInterval(() => {
  //   console.log($socket);
  // }, 1000);
  // this.$socket.emit("user", { me: this.userStore.me });
});

onUnmounted(() => {
  // clearInterval();
  // onlineInterval.value = null;
});
</script>

<template>
  <div class="layout-wrapper" :class="containerClass">
    <app-topbar></app-topbar>
    <app-sidebar></app-sidebar>
    <div class="layout-main-container">
      <div class="layout-main">
        <Transition :name="'fade'">
          <RouterView></RouterView>
        </Transition>
      </div>
      <!-- <app-footer></app-footer> -->
    </div>
    <div class="layout-mask animate-fadein"></div>

    <Dialog
      :visible="modals.team"
      modal
      :header="'Primary Team Required'"
      :style="{ width: '40rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :draggable="false"
      :closable="false"
    >
      <div class="flex flex-col gap-4">
        <!-- ref="primaryTeam" -->
        <v-form :autoComplete="'off'" @submit="userStore.onSetPrimaryTeam">
          <div class="text-sm mb-6">
            Please Select any one of the team below, because you are on multiple
            team.
          </div>

          <div class="flex flex-col gap-4">
            <v-field
              name="Team"
              v-slot="{ value, handleChange, errors }"
              :rules="{ required: true }"
            >
              <FloatLabel class="w-full" variant="in">
                <Select
                  id="primaryTeam"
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
                <label for="primaryTeam">Primary Team</label>
              </FloatLabel>
              <v-message
                name="Team"
                as="span"
                class="text-sm text-red-600 font-bold"
              >
                {{ errors[0] }}
              </v-message>
            </v-field>
          </div>

          <!-- type="submit" -->
          <Button
            label="Update Team"
            rounded
            severity="secondary"
            type="submit"
            :class="'!hidden'"
            ref="onPrimaryTeamBtn"
            id="onPrimaryTeamBtn"
          />
        </v-form>
      </div>

      <template #footer>
        <div class="flex gap-6 mt-8">
          <Button
            label="Update"
            rounded
            @click.prevent="onClickTeamBtn($event)"
            :class="'!text-sm !px-8'"
          />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1.5s ease-in-out;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
