<template>
  <Tasks :formType="'edit'" :formID="$route.params.id" />
</template>

<script>
import Tasks from "@/components/Forms/Tasks/index.vue";
import { useRouter } from "vue-router";
export default {
  components: {
    Tasks,
  },
  beforeRouteEnter(to, from, next) {
    let $router = useRouter();
    let role = window.localStorage.getItem("role");

    if (role == "Member") {
      $router.push({ path: `/tasks` });
    }

    next();
  },
};
</script>

<style lang="scss" scoped></style>
