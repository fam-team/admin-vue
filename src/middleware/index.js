// import router from "@/router";
import { useUser } from "@/stores/user";
import { storeToRefs } from "pinia";
import { useRoute, useRouter } from "vue-router";

const useAuthenticationMiddleware = () => {
  const authMiddleware = async (to, from) => {
    let token = window.localStorage.getItem("token");
    let expiration = window.localStorage.getItem("expiration");
    let now = new Date().getTime();

    // const $router = useRouter();

    if (!token || token == null) {
      window.localStorage.clear();
      return { path: "/login" };
    } else if (!expiration || now > expiration) {
      window.localStorage.clear();
      return { path: "/login" };
    } else {
      const userStore = useUser();
      await userStore.getMe();

      const { myRole, user } = storeToRefs(userStore);

      if (myRole.value) {
        window.localStorage.setItem("role", myRole.value);
      }
    }
  };

  const unAuthMiddleware = (to, from) => {
    let authPages = ["/login", "/register"];

    if (authPages.includes(to.path)) {
      let token = window.localStorage.getItem("token");
      let expiration = window.localStorage.getItem("expiration");
      let now = new Date().getTime();

      if (token) {
        return { path: "/" };
      } else if (now < expiration) {
        return { path: "/" };
      }

      // clearInterval();
    }
  };

  return { authMiddleware, unAuthMiddleware };
};

export { useAuthenticationMiddleware };
