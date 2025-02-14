<template>
  <div class="grid grid-cols-1 gap-6">
    <div class="w-full flex justify-between items-center mb-2">
      <div class="font-bold text-primary text-2xl">operations</div>
      <Button
        label="Go to dashboard"
        size="small"
        @click="$router.push({ path: `/` })"
      />
    </div>

    <div class="flex gap-4">
      <div class="w-2/6">
        <PanelMenu class="w-full" :model="panelItems" />
      </div>
      <div class="w-4/6">
        <KeepAlive>
          <Component :is="steps[currentStep].component" />
        </KeepAlive>
      </div>
    </div>
  </div>
</template>

<script>
import { storeToRefs } from "pinia";
import { useOperations } from "@/stores/operations";
import { useRouter } from "vue-router";

export default {
  setup() {
    let operationStore = useOperations();
    const { currentStep, steps } = storeToRefs(operationStore);
    return { currentStep, steps, operationStore };
  },
  data() {
    return {
      panelItems: [
        // {
        //   label: "Status",
        //   icon: "pi pi-fw pi-check-circle",
        //   items: [
        //     {
        //       label: "Task",
        //       icon: "pi pi-eraser",
        //       command: () => {
        //         this.operationStore.$patch({ currentStep: 0 });
        //       },
        //     },
        //     {
        //       label: "Online Test",
        //       icon: "pi pi-heart",
        //     },
        //   ],
        // },
        {
          label: "Status",
          icon: "pi pi-fw pi-check-circle",
          command: () => {
            this.operationStore.$patch({ currentStep: 0 });
          },
        },
        {
          label: "Evaluated",
          icon: "pi pi-fw pi-filter-fill",
          command: () => {
            this.operationStore.$patch({ currentStep: 1 });
          },
        },
        {
          label: "Teams Logo",
          icon: "pi pi-fw pi-cloud-upload",
          command: () => {},
        },
      ],
    };
  },
  async mounted() {
    await this.operationStore.onInit(this.$axios);
  },
  methods: {},
  // beforeRouteEnter(to, from, next) {
  //   let $router = useRouter();

  //   let role = window.localStorage.getItem("role");

  //   if (role != "Super Admin") {
  //     $router.push({ path: `/` });
  //   }

  //   next();
  // },
};
</script>

<style></style>
