<template>
    <div class="grid gap-6">
        <div class="col-12 w-full flex justify-between items-center">
            <div class="font-bold text-primary text-2xl">{{ formType == 'add' ? `Create` : `Update` }} Technology</div>
            <Button label="Go back" size="small" @click="$router.go(-1)" />
        </div>

        <div class="card shadow-md p-8">
            <v-form ref="technologyForm" autocomplete="off" @submit="onHandleFormSubmit">
                <div class="font-bold text-primary">Technology Info</div>

                <Divider :class="'!mb-8'" />

                <div class="flex flex-col gap-4 w-3/5">
                    <IftaLabel>
                        <v-field name="Name" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                            <InputText id="Name" name="Name" v-model="technology.name" :modelValue="value" @update:modelValue="handleChange" :class="'w-full'" />
                            <label for="Name">Name</label>

                            <v-message name="Name" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                        </v-field>
                    </IftaLabel>

                    <!-- <IftaLabel>
                        <Textarea id="description" v-model="team.description" rows="5" :class="'w-full'" style="resize: vertical" />
                        <label for="description">Description</label>
                    </IftaLabel> -->
                </div>

                <div class="flex justify-end">
                    <Button :class="'!px-12 !text-sm !font-bold'" type="submit" rounded size="large" :label="formType == 'add' ? `Create` : `Update`" />
                </div>
            </v-form>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        formType: {
            type: String,
            default: 'add'
        },
        formID: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            technology: {
                name: null
            }
        };
    },
    computed: {},
    async mounted() {
        if (this.formType == 'edit') {
            await this.onGetTechnology();
        }
    },
    methods: {
        async onHandleFormSubmit() {
            if (this.formType == 'add') {
                await this.onCreateTechnology();
            } else {
                await this.onUpdateTechnology();
            }
        },
        async onCreateTechnology() {
            try {
                let { data } = await this.$axios({
                    url: `/technology`,
                    method: 'POST',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    data: { ...this.technology }
                });
                this.$router.push({ path: `/technologies` });
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        async onUpdateTechnology() {
            const { name } = this.technology;
            try {
                let { data } = await this.$axios({
                    url: `/team/${this.formID}`,
                    method: 'PATCH',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    data: { name }
                });
                this.$router.push({ path: `/technologies` });
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        async onGetTechnology() {
            try {
                let { data } = await this.$axios({
                    url: `/technology/${this.formID}`,
                    method: 'GET',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    }
                });
                this.technology = { ...data.data };
                this.$refs.technologyForm.setFieldValue('Name', this.technology.name);
            } catch (error) {
                console.error('Error : ', error);
            }
        }
    }
};
</script>

<style scoped></style>
