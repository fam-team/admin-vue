import { useRouter } from "vue-router";

const useUserMiddleware = ({ $socket }) => {
  const superAdminRole = (to, from, next) => {
    let $router = useRouter();
    let role = window.localStorage.getItem("role");
    console.log("$socket : ", $socket);

    if (role != "Super Admin") {
      $router.push({ path: `/` });
    }

    next();
  };

  return { superAdminRole };
};

export { useUserMiddleware };
