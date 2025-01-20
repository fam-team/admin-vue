<template>
    <div class="grid gap-6">
        <div class="col-12 w-full flex justify-between items-center">
            <div class="font-bold text-primary text-2xl">Resources</div>
            <Button label="Add new resource" size="small" @click="$router.push({ path: `/resource/add` })" />
        </div>

        <div class="col-12">
            <DataTable :value="allResources?.docs && [...allResources.docs]" tableStyle="min-width: 50rem" :rowHover="true">
                <Column field="title" header="Title"></Column>

                <Column header="Link">
                    <template #body="slotProps">
                        <div v-if="slotProps?.data?.link">
                            <a :href="slotProps.data.link" class="cursor-pointer" target="_blank">{{ slotProps.data.link }}</a>
                        </div>
                    </template>
                </Column>

                <Column header="Type">
                    <template #body="slotProps">
                        <div v-if="slotProps?.data?.type">
                            <!-- {{ slotProps.data.type }} -->
                            <div v-if="slotProps.data.type == 'Online'" class="flex gap-2">
                                <Image src="/icons/google_icon.svg" width="20" />
                                <div class="">{{ slotProps.data.type }}</div>
                            </div>
                            <div v-if="slotProps.data.type == 'YouTube'" class="flex gap-2">
                                <Image src="/icons/youtube_icon.svg" width="20" />
                                <div class="">{{ slotProps.data.type }}</div>
                            </div>
                            <div v-if="slotProps.data.type == 'Custom'" class="flex gap-2">
                                <Image src="/icons/custom_icon.svg" width="20" />
                                <div class="">{{ slotProps.data.type }}</div>
                            </div>
                            <!-- <a :href="slotProps.data.link" class="cursor-pointer" target="_blank">{{ slotProps.data.link }}</a> -->
                        </div>
                    </template>
                </Column>

                <!-- <Column field="title" header="Title"></Column> -->

                <!-- <Column field="description" header="Description"></Column> -->

                <Column header="Actions" class="w-1">
                    <template #body="slotProps">
                        <Button type="button" icon="pi pi-ellipsis-v" @click="toggleActions($event, slotProps.data._id)" aria-haspopup="true" aria-controls="overlay_menu" size="small" severity="secondary" text />
                        <Menu ref="actionMenu" id="overlay_menu" :model="items" :popup="true" />
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>
</template>

<script>
export default {
    setup() {},
    data() {
        return {
            allResources: {},
            items: [
                // {
                //     label: 'View',
                //     icon: 'pi pi-eye',
                //     command: () => {
                //         this.$router.push({
                //             path: `/user/${this.selectedRowId}`
                //         });
                //     }
                // },
                {
                    label: 'Edit',
                    icon: 'pi pi-pencil',
                    command: () => {
                        this.$router.push({ path: `/resource/edit/${this.selectedRowId}` });
                    }
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-trash',
                    command: () => {
                        this.$swal({
                            title: 'Are you sure!',
                            text: 'Do you want to delete this admin!',
                            position: 'top',
                            icon: 'error',
                            allowOutsideClick: false,
                            allowEscapekey: false,
                            confirmButtonText: `
                <i class="pi pi-trash"></i> Delete
              `,
                            showCloseButton: true,
                            confirmButtonColor: '#DC2626'
                        }).then(({ isConfirmed }) => {
                            if (isConfirmed) {
                                this.onDeleteAdmin(this.selectedRowId);
                            }
                        });
                    }
                }
            ],
            selectedRowId: null
        };
    },
    methods: {
        async onGetResources() {
            try {
                let { data } = await this.$axios({
                    url: `/resources`,
                    method: 'GET',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    params: {
                        canPaginate: true
                    }
                });
                this.allResources = data?.data && { ...data.data };
            } catch (error) {
                console.error('Error : ', error);
            }
        },
        toggleActions(event, id) {
            this.$refs.actionMenu.toggle(event);
            this.selectedRowId = id;
            setTimeout(() => {
                this.$refs.actionMenu.hide(event);
            }, 3000);
        }
    },
    async created() {
        await this.onGetResources();
    }
};
</script>

<style scoped></style>
