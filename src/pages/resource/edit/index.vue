<template>
  <Resource :formType="'edit'" :formID="$route.params.id" />
</template>

<script>
import Resource from "@/components/Forms/Resource/index.vue";
import { useRouter } from "vue-router";
export default {
  components: {
    Resource,
  },
  beforeRouteEnter(to, from, next) {
    let $router = useRouter();
    let role = window.localStorage.getItem("role");

    if (role == "Member") {
      $router.push({ path: `/resources` });
    }

    next();
  },
};
</script>

<style lang="scss" scoped></style>
