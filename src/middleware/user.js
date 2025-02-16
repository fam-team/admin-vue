import { useRouter } from "vue-router";

const useUserMiddleware = () => {
  const superAdminRole = (to, from, next) => {
    let $router = useRouter();
    let role = window.localStorage.getItem("role");

    if (role != "Super Admin") {
      $router.push({ path: `/` });
    }

    next();
  };

  return { superAdminRole };
};

export { useUserMiddleware };
