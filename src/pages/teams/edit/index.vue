<template>
    <Teams :formType="'edit'" :formID="$route.params.id" />
</template>

<script>
import Teams from '@/components/Forms/Teams/index.vue';
export default {
    components: {
        Teams
    }
};
</script>

<style lang="scss" scoped></style>
