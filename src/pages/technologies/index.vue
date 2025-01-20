<template>
    <div class="grid gap-6">
        <div class="col-12 w-full flex justify-between items-center">
            <div class="font-bold text-primary text-2xl">Technologies</div>
            <Button label="Add new technology" size="small" @click="$router.push({ path: `/technology/add` })" />
        </div>

        <div class="col-12">
            <DataTable :value="allTechnologies?.docs && [...allTechnologies.docs]" tableStyle="min-width: 50rem" :rowHover="true">
                <Column field="name" header="Name" class="w-300"></Column>

                <Column header="Total No of Resources"></Column>

                <!-- <Column header="Created By">
                    <template #body="slotProps">
                        <div>{{ slotProps?.data?.createdBy?.username ? `${slotProps.data.createdBy.username}` : `-` }}</div>
                    </template>
                </Column> -->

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
            allTechnologies: {},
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
                        this.$router.push({ path: `/technology/edit/${this.selectedRowId}` });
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
        async onGetTechnologies() {
            try {
                let { data } = await this.$axios({
                    url: `/technologies`,
                    method: 'GET',
                    headers: {
                        Authorization: 'Bearer ' + window.localStorage.getItem('token')
                    },
                    params: { canPaginate: true }
                });
                this.allTechnologies = data?.data && { ...data.data };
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
        await this.onGetTechnologies();
    }
};
</script>

<style scoped></style>
