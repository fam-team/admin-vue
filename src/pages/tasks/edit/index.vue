<template>
  <Tasks :formType="'edit'" :formID="$route.params.id" />
</template>

<script>
import Tasks from "@/components/Forms/Tasks/index.vue";
export default {
  components: {
    Tasks,
  },
};
</script>

<style lang="scss" scoped></style>
