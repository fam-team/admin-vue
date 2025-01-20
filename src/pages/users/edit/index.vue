<template>
    <div>
        <Users :formType="'edit'" :formID="$route.params.id" />
    </div>
</template>

<script>
import UserForm from '@/components/Forms/Users/index.vue';
export default {
    components: {
        UserForm
    }
};
</script>

<style lang="scss" scoped></style>
