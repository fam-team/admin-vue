<template>
    <div class="grid gap-6">
        <div class="col-12 w-full flex justify-between items-center">
            <div class="font-bold text-primary text-2xl">{{ formType == 'add' ? `Create` : `Update` }} User</div>
            <Button label="Go back" size="small" @click="$router.go(-1)" />
        </div>

        <div class="card">
            <v-form ref="usersForm" :autoComplete="'off'" @submit="onHandleSubmit">
                <div class="card shadow-md p-8">
                    <div class="mb-10">
                        <div class="font-bold text-primary">Personal Details</div>

                        <Divider :class="'!mb-8'" />

                        <div class="flex flex-col gap-4 w-3/5">
                            <IftaLabel>
                                <v-field name="User Name" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                                    <InputText id="User Name" name="User Name" v-model="user.username" :modelValue="value" @update:modelValue="handleChange" :class="'w-full'" />
                                    <label for="User Name">User Name</label>

                                    <v-message name="User Name" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                                </v-field>
                            </IftaLabel>

                            <IftaLabel>
                                <v-field name="Full Name" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                                    <InputText id="fullname" name="fullname" v-model="user.fullname" :modelValue="value" @update:modelValue="handleChange" :class="'w-full'" />
                                    <label for="fullname">Full Name</label>

                                    <v-message name="Full Name" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                                </v-field>
                            </IftaLabel>

                            <IftaLabel v-if="formType == 'add'">
                                <v-field name="Password" v-slot="{ value, handleChange, errors }" :rules="{ required: true, min: 8 }">
                                    <Password id="Password" name="Password" v-model="user.password" :modelValue="value" @update:modelValue="handleChange" :class="'w-full'" :inputClass="'w-full'" />
                                    <label for="Password">Password</label>

                                    <v-message name="Password" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                                </v-field>
                            </IftaLabel>

                            <IftaLabel>
                                <Textarea id="address" v-model="user.address" cols="30" style="resize: none; width: 100% !important" />
                                <label for="address">Address</label>
                            </IftaLabel>

                            <div class="flex gap-4">
                                <label for="" class="text-sm font-bold">Gender</label>

                                <div class="flex gap-6">
                                    <div class="flex items-center gap-2">
                                        <RadioButton v-model="user.gender" inputId="Male" name="gender" value="Male" />
                                        <label for="Male">Male</label>
                                    </div>

                                    <div class="flex items-center gap-2">
                                        <RadioButton v-model="user.gender" inputId="Female" name="gender" value="Female" />
                                        <label for="Female">Female</label>
                                    </div>
                                </div>
                            </div>

                            <div class="flex gap-4 items-center">
                                <div class="font-bold text-sm w-[8rem]">Date of birth</div>
                                <DatePicker v-model="user.dob" :class="'w-full'" />
                            </div>
                        </div>
                    </div>

                    <div class="mb-10">
                        <div class="font-bold text-primary">Other information</div>

                        <Divider :class="'!mb-8'" />

                        <div class="flex flex-col gap-4 w-3/5">
                            <div class="mb-4">
                                <v-field name="Role" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                                    <label :class="'text-sm font-bold'">Role</label>
                                    <VueMultiselect class="mt-2" v-model="user.role" :modelValue="value" @update:modelValue="handleChange" :options="options.roles" :taggable="true" />

                                    <v-message name="Role" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                                </v-field>
                            </div>

                            <div class="mb-4">
                                <v-field name="Professional Status" v-slot="{ value, handleChange, errors }" :rules="{ required: true }">
                                    <label :class="'text-sm font-bold'">Professional Status</label>
                                    <VueMultiselect class="mt-2" v-model="user.professionalStatus" :modelValue="value" @update:modelValue="handleChange" :options="options.professionalStatus" :taggable="true" />

                                    <v-message name="Professional Status" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                                </v-field>
                            </div>
                        </div>
                    </div>

                    <div class="mb-10">
                        <div class="font-bold text-primary">Contact information</div>

                        <Divider :class="'!mb-8'" />

                        <div class="flex flex-col gap-4 w-3/5">
                            <div class="mb-4">
                                <v-field name="Phone Number" v-slot="{ value, handleChange, errors }" :rules="{ required: true, min: 10, max: 10 }">
                                    <IftaLabel>
                                        <InputNumber :class="'w-full'" v-model="user.phoneNumber" :useGrouping="false" fluid :modelValue="value" @update:modelValue="handleChange" inputId="Phone Number" />
                                        <label for="Phone Number">Phone Number (WhatsApp)</label>
                                    </IftaLabel>

                                    <v-message name="Phone Number" as="span" class="text-sm text-red-600">{{ errors[0] }}</v-message>
                                </v-field>
                            </div>
                        </div>
                    </div>

                    <div class="flex justify-end">
                        <Button :label="formType == 'add' ? `Create User` : `Update User`" size="large" type="submit" rounded :class="'!px-8'" />
                    </div>
                </div>
            </v-form>
        </div>
    </div>
</template>

<script>
// Need to add middleware to redirect dashboard if user role is admin or member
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
            schema: {
                UserName: 'required',
                'Full Name': 'required',
                Password: 'required|min:8',
                Role: 'required',
                'Professional Status': 'required',
                'Phone Number': 'required|min:10|max:10'
            },
            user: {
                username: null,
                fullname: null,
                phoneNumber: null,
                dob: new Date(),
                professionalStatus: 'Non IT',
                role: 'Member',
                gender: null,
                address: null
            },
            options: {
                roles: ['Admin', 'Member'],
                professionalStatus: ['Home Maker', 'Non IT', 'IT']
            }
        };
    },
    computed: {},
    async created() {
        if (this.formType == 'edit') {
            await this.onGetUser();
        }
    },
    mounted() {
        this.onSetFormInitialValues();
    },
    methods: {
        async onAddUser() {
            try {
                let { data } = await this.$axios({
                    url: `/user`,
                    method: 'POST',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    data: {
                        ...this.user
                    }
                });
                // console.log('New User Data : ', data);
                this.$router.push({ path: `/users` });
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        async onUpdateUser() {
            try {
                let { data } = await this.$axios({
                    url: `/user/${this.formID}`,
                    method: 'PATCH',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    data: { ...this.user }
                });
                this.$router.push({ path: `/users` });
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        async onGetUser() {
            try {
                let { data } = await this.$axios({
                    url: `/user/${this.formID}`,
                    method: 'GET',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    }
                });
                this.user = { ...data.data };
                this.onSetFormInitialValues();
                // this.$refs.usersForm.setFieldValue('User Name', this.user.username);
                // this.$refs.usersForm.setFieldValue('Full Name', this.user.fullname);
                // this.$refs.usersForm.setFieldValue('Role', this.user.role);
                // this.$refs.usersForm.setFieldValue('Professional Status', this.user.professionalStatus);
                // this.$refs.usersForm.setFieldValue('Phone Number', this.user.phoneNumber);
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        onSetFormInitialValues() {
            if (this.formType == 'edit') {
                this.$refs.usersForm.setFieldValue('User Name', this.user.username);
                this.$refs.usersForm.setFieldValue('Full Name', this.user.fullname);
                this.$refs.usersForm.setFieldValue('Phone Number', this.user.phoneNumber);
            }
            this.$refs.usersForm.setFieldValue('Role', this.user.role);
            this.$refs.usersForm.setFieldValue('Professional Status', this.user.professionalStatus);
        },
        onHandleSubmit() {
            if (this.formType == 'add') {
                this.onAddUser();
            } else {
                this.onUpdateUser();
            }
        }
    }
};
</script>

<style scoped></style>
