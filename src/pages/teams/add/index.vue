<template>
  <Teams :formType="'add'" :formID="''" />
</template>

<script>
import Teams from "@/components/Forms/Teams/index.vue";
import { useRouter } from "vue-router";
export default {
  components: {
    Teams,
  },
  beforeRouteEnter(to, from, next) {
    let $router = useRouter();
    let role = window.localStorage.getItem("role");

    if (role != "Super Admin") {
      $router.push({ path: `/teams` });
    }

    next();
  },
};
</script>

<style lang="scss" scoped></style>
