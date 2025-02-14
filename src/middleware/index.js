// import router from "@/router";
import { useUser } from "@/stores/user";
import { storeToRefs } from "pinia";
import { useRoute, useRouter } from "vue-router";

const useAuthenticationMiddleware = ({ $socket }) => {
  const authMiddleware = async (to, from) => {
    let token = window.localStorage.getItem("token");
    let expiration = window.localStorage.getItem("expiration");
    let now = new Date().getTime();

    const $router = useRouter();

    if (!token || token == null) {
      window.localStorage.clear();
      return { path: "/login" };
    } else if (!expiration || now > expiration) {
      window.localStorage.clear();
      return { path: "/login" };
    } else {
      const userStore = useUser();
      await userStore.getMe();

      // const { myRole } = storeToRefs(userStore);
      // console.log(userStore.me.user);

      const { myRole, user } = storeToRefs(userStore);

      // let role = userStore?.me?.user?.role;

      if (myRole.value) {
        window.localStorage.setItem("role", myRole.value);
      }

      // console.log("$socket : ", $socket);

      setInterval(() => {
        $socket.emit("isOnline", {
          isOnline: window.navigator.onLine,
          _id: user.value._id,
        });
      }, 7000);

      // console.log(role);

      // if (role == "Member" && to.name == "task-add") {
      //   // this.$router.push({ path: `/` });
      //   return { path: `/tasks` };
      // }

      // console.log("to : ", to);
      // console.log("from : ", from);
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

      clearInterval();
    }
  };

  return { authMiddleware, unAuthMiddleware };
};

export { useAuthenticationMiddleware };
