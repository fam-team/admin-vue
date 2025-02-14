import Status from "@/components/Operations/Status/index.vue";
import Evaluated from "@/components/Operations/Evaluated/index.vue";
import { useToast } from "primevue";

import { defineStore } from "pinia";

export const useOperations = defineStore(`operations`, {
  state: () => {
    const toast = useToast();

    return {
      toast,
      $axios: null,
      currentStep: 0,
      steps: [
        {
          name: "Status",
          component: Status,
        },
        {
          name: "Evaluated",
          component: Evaluated,
        },
      ],
      allStatus: null,
      allEvaluateds: null,
      modals: {
        status: false,
        evaluated: false,
      },
      status: {
        label: null,
        value: null,
      },
      evaluated: {
        type: null,
        value: null,
      },
      loadings: {
        status: false,
        evaluated: false,
      },
    };
  },
  getters: {},
  actions: {
    async onInit($axios) {
      this.$axios = $axios;
      await this.onGetAllStatus();
    },
    async onGetAllStatus() {
      try {
        let { data } = await this.$axios({
          url: `/statuses`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.allStatus = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        await this.onGetAllEvaluated();
      }
    },
    async onGetAllEvaluated() {
      try {
        let { data } = await this.$axios({
          url: `/evaluatedes`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.allEvaluateds = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onAddStatus() {
      this.loadings.status = true;
      try {
        let { data } = await this.$axios({
          url: `/status`,
          method: "POST",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: { ...this.status },
        });
        this.$patch({ modals: { status: false } });

        await this.onGetAllStatus();

        this.toast.add({
          severity: "success",
          summary: "Status Saved",
          detail: "Status has been saved successfully",
          life: 3000,
        });
      } catch (error) {
        console.error("Error : ", error);
        this.toast.add({
          severity: "error",
          summary: "Try again",
          detail: "Status doesn't save properly, please try again later",
          life: 3000,
        });
      } finally {
        this.loadings.status = false;
      }
    },
    async onAddEvaluated() {
      this.loadings.evaluated = true;
      try {
        let { data } = await this.$axios({
          url: `/evaluated`,
          method: "POST",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: { ...this.evaluated },
        });

        this.$patch({ modals: { evaluated: false } });

        await this.onGetAllEvaluated();

        this.toast.add({
          severity: "success",
          summary: "Evaluated Saved",
          detail: "Evaluated has been saved succussfully",
          life: 3000,
        });
      } catch (error) {
        console.error("Error : ", error);
        this.toast.add({
          severity: "error",
          summary: "Try again",
          detail: "Evaluated doesn't save properly, please try again later",
          life: 3000,
        });
      } finally {
        this.loadings.evaluated = false;
      }
    },
    async onDeleteStatus({ id }) {
      try {
        let { data } = await this.$axios({
          url: `/status/${id}`,
          method: "DELETE",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        await this.onGetAllStatus();
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onDeleteEvaluated({ id }) {
      try {
        let { data } = await this.$axios({
          url: `/evaluated/${id}`,
          method: "DELETE",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        await this.onGetAllEvaluated();
      } catch (error) {
        console.error("Error : ", error);
      }
    },
  },
  persist: false,
});
