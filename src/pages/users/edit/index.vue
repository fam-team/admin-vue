<template>
  <div>
    <Users :formType="'edit'" :formID="$route.params.id" />
  </div>
</template>

<script>
import UserForm from "@/components/Forms/Users/index.vue";
import { useRouter } from "vue-router";

export default {
  components: {
    UserForm,
  },
  beforeRouteEnter(to, from, next) {
    let $router = useRouter();
    let role = window.localStorage.getItem("role");

    if (role == "Member") {
      $router.push({ path: `/technologies` });
    }

    next();
  },
};
</script>

<style lang="scss" scoped></style>
