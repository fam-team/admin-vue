<template>
  <div>
    <Users :formType="'add'" :formID="''" />
  </div>
</template>

<script>
import Users from "@/components/Forms/Users/index.vue";
import { useRouter } from "vue-router";
export default {
  components: {
    Users,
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
