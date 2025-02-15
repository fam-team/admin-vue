<template>
  <Technology :formType="'edit'" :formID="$route.params.id" />
</template>

<script>
import Technology from "@/components/Forms/Technology/index.vue";
import { useRouter } from "vue-router";
export default {
  components: {
    Technology,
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
