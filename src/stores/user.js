import axios from "axios";
import { defineStore } from "pinia";

export const useUser = defineStore("user-store", {
  state() {
    return {
      me: {},
    };
  },
  getters: {
    myTeams(state) {
      return state?.me?.myTeams || null;
    },
  },
  actions: {
    async getMe() {
      try {
        const apiBase = import.meta.env.VITE_BASE_API;
        let { data } = await axios({
          baseURL: apiBase,
          url: `/me`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.$patch({
          me: { ...data.data },
        });
      } catch (error) {
        console.error("Error : ", error);
      }
    },
  },
  persist: false,
});
