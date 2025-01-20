<template>
    <Resource :formType="'edit'" :formID="$route.params.id" />
</template>

<script>
import Resource from '@/components/Forms/Resource/index.vue';
export default {
    components: {
        Resource
    }
};
</script>

<style lang="scss" scoped></style>
