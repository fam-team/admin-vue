<template>
  <Teams :formType="'edit'" :formID="$route.params.id" />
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

    if (role == "Member") {
      $router.push({ path: `/teams` });
    }

    next();
  },
};
</script>

<style lang="scss" scoped></style>
