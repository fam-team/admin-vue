<template>
    <div class="grid gap-6">
        <div class="col-12 w-full flex justify-between items-center">
            <div class="font-bold text-primary text-2xl">{{ formType == 'add' ? `Create` : `Update` }} Resource</div>
            <Button label="Go back" size="small" @click="$router.go(-1)" />
        </div>

        <div class="card shadow-md p-8">
            <v-form ref="resourceForm" autocomplete="off" @submit="onHandleFormSubmit">
                <div class="font-bold text-primary">Resource Info</div>

                <Divider :class="'!mb-8'" />

                <div class="flex flex-col gap-4 w-3/5">
                    <IftaLabel>
                        <v-field name="Title" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                            <InputText id="Title" name="Title" v-model="resource.title" :modelValue="value" @update:modelValue="handleChange" :class="'w-full'" />
                            <label for="Title">Title</label>
                            <v-message name="Title" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                        </v-field>
                    </IftaLabel>

                    <IftaLabel>
                        <v-field name="Type" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                            <Select :options="options.type" v-model="resource.type" :modelValue="value" @update:modelValue="handleChange" inputId="type" class="w-full">
                                <template #value="slotProps">
                                    <div v-if="slotProps.value == 'Online'" class="flex items-center gap-2">
                                        <Image src="/icons/google_icon.svg" width="15" />
                                        <div class="text-sm">{{ slotProps.value }}</div>
                                    </div>
                                    <div v-if="slotProps.value == 'YouTube'" class="flex gap-2">
                                        <Image src="/icons/youtube_icon.svg" width="15" />
                                        <div class="text-sm">{{ slotProps.value }}</div>
                                    </div>
                                    <div v-if="slotProps.value == 'Custom'" class="flex gap-2">
                                        <Image src="/icons/custom_icon.svg" width="15" />
                                        <div class="text-sm">{{ slotProps.value }}</div>
                                    </div>
                                </template>
                                <template #option="slotProps">
                                    <div v-if="slotProps.option == 'Online'" class="flex gap-2">
                                        <Image src="/icons/google_icon.svg" width="20" />
                                        <div class="">{{ slotProps.option }}</div>
                                    </div>
                                    <div v-if="slotProps.option == 'YouTube'" class="flex gap-2">
                                        <Image src="/icons/youtube_icon.svg" width="20" />
                                        <div class="">{{ slotProps.option }}</div>
                                    </div>
                                    <div v-if="slotProps.option == 'Custom'" class="flex gap-2">
                                        <Image src="/icons/custom_icon.svg" width="20" />
                                        <div class="">{{ slotProps.option }}</div>
                                    </div>
                                </template>
                            </Select>
                            <label for="type">Type</label>

                            <v-message name="Type" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                        </v-field>
                    </IftaLabel>

                    <IftaLabel>
                        <v-field name="Link" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                            <InputText id="Link" name="Link" v-model="resource.link" :modelValue="value" @update:modelValue="handleChange" :class="'w-full'" />
                            <label for="Link">Link</label>

                            <v-message name="Link" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                        </v-field>
                    </IftaLabel>

                    <IftaLabel>
                        <Textarea id="description" v-model="resource.description" rows="5" :class="'w-full'" style="resize: vertical" />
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
            resource: {
                title: null,
                link: null,
                description: null,
                type: 'Online'
            },
            options: {
                type: ['Online', 'Custom', 'YouTube']
            }
        };
    },
    async mounted() {
        if (this.formType == 'edit') {
            await this.onGetResource();
        }
        this.onSetFormInitialValues();
    },
    methods: {
        async onHandleFormSubmit() {
            if (this.formType == 'add') {
                await this.onCreateResource();
            } else {
                await this.onUpdateResource();
            }
        },
        async onCreateResource() {
            try {
                let { data } = await this.$axios({
                    url: `/resource`,
                    method: 'POST',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    data: { ...this.resource }
                });
                this.$router.push({ path: `/resource` });
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        async onUpdateResource() {
            const { title, link, description, type } = this.resource;
            try {
                let { data } = await this.$axios({
                    url: `/resource/${this.formID}`,
                    method: 'PATCH',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    data: { title, link, description, type }
                });
                this.$router.push({ path: `/resources` });
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        async onGetResource() {
            try {
                let { data } = await this.$axios({
                    url: `/resource/${this.formID}`,
                    method: 'GET',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    }
                });
                this.resource = { ...data.data };
                this.onSetFormInitialValues();
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        onSetFormInitialValues() {
            if (this.formType == 'edit') {
                this.$refs.resourceForm.setFieldValue('Title', this.resource.title);
                this.$refs.resourceForm.setFieldValue('Link', this.resource.link);
            }
            this.$refs.resourceForm.setFieldValue('Type', this.resource.type);
        }
    }
};
</script>

<style scoped></style>
