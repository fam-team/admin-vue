<template>
    <Technology :formType="'edit'" :formID="$route.params.id" />
</template>

<script>
import Technology from '@/components/Forms/Technology/index.vue';
export default {
    components: {
        Technology
    }
};
</script>

<style lang="scss" scoped></style>
