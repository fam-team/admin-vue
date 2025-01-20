<template>
    <div class="grid gap-6">
        <div class="col-12 w-full flex justify-between items-center">
            <div class="font-bold text-primary text-2xl">{{ formType == 'add' ? `Create` : `Update` }} Team</div>
            <Button label="Go back" size="small" @click="$router.go(-1)" />
        </div>

        <div class="card shadow-md p-8">
            <v-form ref="teamsForm" autocomplete="off" @submit="onHandleFormSubmit">
                <div class="font-bold text-primary">Team Info</div>

                <Divider :class="'!mb-8'" />

                <div class="flex flex-col gap-4 w-3/5">
                    <IftaLabel>
                        <v-field name="Name" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                            <InputText id="Name" name="Name" v-model="team.name" :modelValue="value" @update:modelValue="handleChange" :class="'w-full'" />
                            <label for="Name">Name</label>

                            <v-message name="Name" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                        </v-field>
                    </IftaLabel>

                    <IftaLabel>
                        <Textarea id="description" v-model="team.description" rows="5" :class="'w-full'" style="resize: vertical" />
                        <label for="description">Description</label>
                    </IftaLabel>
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
            team: {
                name: null,
                description: null
            }
        };
    },
    computed: {},
    async mounted() {
        if (this.formType == 'edit') {
            await this.onGetTeam();
        }
    },
    methods: {
        async onHandleFormSubmit() {
            if (this.formType == 'add') {
                await this.onAddTeam();
            } else {
                await this.onUpdateTeam();
            }
        },
        async onAddTeam() {
            try {
                let { data } = await this.$axios({
                    url: `/team`,
                    method: 'POST',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    data: { ...this.team }
                });
                this.$router.push({ path: `/teams` });
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        async onUpdateTeam() {
            const { name, description } = this.team;
            try {
                let { data } = await this.$axios({
                    url: `/team/${this.formID}`,
                    method: 'PATCH',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    data: { name, description }
                });
                this.$router.push({ path: `/teams` });
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        async onGetTeam() {
            try {
                let { data } = await this.$axios({
                    url: `/team/${this.formID}`,
                    method: 'GET',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    }
                });
                this.team = { ...data.data };
                this.$refs.teamsForm.setFieldValue('Name', data.data.name);
            } catch (error) {
                console.error('Error : ', error);
            }
        }
    }
};
</script>

<style scoped></style>
