<template>
    <div>
        <Users :formType="'add'" :formID="''" />
    </div>
</template>

<script>
import Users from '@/components/Forms/Users/index.vue';
export default {
    components: {
        Users
    }
};
</script>

<style lang="scss" scoped></style>
