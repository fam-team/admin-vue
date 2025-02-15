<template>
  <div class="grid gap-6">
    <div class="col-12 w-full flex justify-between items-center">
      <div class="font-bold text-primary text-2xl">Task Info</div>
      <Button label="Go back" size="small" @click="$router.go(-1)" />
    </div>

    <div class="card"></div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      task: {},
    };
  },
  async created() {
    this.onGetTask();
  },
  methods: {
    async onGetTask() {
      try {
        let { data } = await this.$axios({
          url: `/task/${this.$route.params.id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.task = data?.data && { ...data.data };
      } catch (error) {
        console.error("Error : ", error);
      }
    },
  },
};
</script>

<style></style>
