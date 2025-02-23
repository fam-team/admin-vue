import axios from "axios";
import { defineStore } from "pinia";
import { useRouter } from "vue-router";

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
    myRole(state) {
      return state?.me?.user?.role || null;
    },
    user(state) {
      return state?.me?.user || null;
    },
    isPrimaryTeamRequire(state) {
      return state?.me?.myTeams.length > 1 && !state?.me?.user?.primaryTeam
        ? true
        : false;
    },
    primaryTeam(state) {
      if (state?.me?.user?.primaryTeam && state?.me?.myTeams.length > 1) {
        let team = state.me.myTeams.find(
          (team) => team?.team._id == state.me.user.primaryTeam
        );

        return team?.team && (team.team || null);
      } else {
        let team = state.me.myTeams[0];

        return team?.team && (team.team || null);
      }
    },
  },
  actions: {
    async getMe() {
      try {
        const apiBase =
          import.meta.env.VITE_BASE_API ||
          "https://admin-node-rho.vercel.app/api";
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
    async onSetPrimaryTeam() {
      try {
        const apiBase =
          import.meta.env.VITE_BASE_API ||
          "https://admin-node-rho.vercel.app/api";

        let { data } = await axios({
          baseURL: apiBase,
          url: `/update-my-profile`,
          method: "POST",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: {
            primaryTeam: this.me.user.primaryTeam,
          },
        });
        // router.replace();
        window.location.reload();
        // console.log("Data : ", data);
      } catch (error) {
        console.error("Error : ", error);
      }
    },
  },
  persist: false,
});
