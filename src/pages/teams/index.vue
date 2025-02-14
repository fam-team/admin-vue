<template>
  <div class="grid grid-cols-1 gap-6">
    <div class="w-full flex justify-between items-center">
      <div class="font-bold text-primary text-2xl">Teams</div>
      <Button
        v-if="myRole == 'Super Admin'"
        label="Add new team"
        size="small"
        @click="$router.push({ path: `/team/add` })"
      />
    </div>

    <div class="card p-6 rounded-xl shadow-md">
      <DataTable
        :value="allTeams?.docs && [...allTeams.docs]"
        tableStyle="min-width: 50rem"
        :rowHover="true"
      >
        <template #empty>
          <div class="h-[4rem] flex justify-center items-center">
            No teams found.
          </div>
        </template>

        <Column field="name" header="Name"></Column>
        <Column field="description" header="Description"></Column>

        <Column header="Created By">
          <template #body="slotProps">
            <div>
              {{
                slotProps?.data?.createdBy?.username
                  ? `${slotProps.data.createdBy.username}`
                  : `-`
              }}
            </div>
          </template>
        </Column>

        <Column header="Actions" class="w-1" v-if="myRole != 'Member'">
          <template #body="slotProps">
            <Button
              type="button"
              icon="pi pi-ellipsis-v"
              @click="toggleActions($event, slotProps.data._id)"
              aria-haspopup="true"
              aria-controls="overlay_menu"
              size="small"
              severity="secondary"
              text
            />
            <Menu
              ref="actionMenu"
              id="overlay_menu"
              :model="items"
              :popup="true"
            />
          </template>
        </Column>
      </DataTable>
      <Paginator
        :rows="allTeams.limit"
        :totalRecords="allTeams.totalDocs"
        :totalPages="allTeams.totalPages"
        @page="getPage($event)"
      ></Paginator>
    </div>
  </div>
</template>

<script>
import { storeToRefs } from "pinia";
import { useUser } from "@/stores/user";
export default {
  setup() {
    let userStore = useUser();
    let { myRole } = storeToRefs(userStore);
    return { myRole };
  },
  data() {
    return {
      allTeams: {},
      items: [
        {
          label: "View",
          icon: "pi pi-eye",
          command: () => {
            this.$router.push({
              path: `/team/view/${this.selectedRowId}`,
            });
          },
        },
        {
          label: "Edit",
          icon: "pi pi-pencil",
          command: () => {
            this.$router.push({ path: `/team/edit/${this.selectedRowId}` });
          },
        },
        {
          label: "Delete",
          icon: "pi pi-trash",
          command: () => {
            this.$swal({
              title: "Are you sure!",
              text: "Do you want to delete this admin!",
              position: "top",
              icon: "error",
              allowOutsideClick: false,
              allowEscapekey: false,
              confirmButtonText: `
                <i class="pi pi-trash"></i> Delete
              `,
              showCloseButton: true,
              confirmButtonColor: "#DC2626",
            }).then(({ isConfirmed }) => {
              if (isConfirmed) {
                this.onDeleteAdmin(this.selectedRowId);
              }
            });
          },
        },
      ],
      selectedRowId: null,
    };
  },
  methods: {
    async onGetTeams() {
      try {
        let { data } = await this.$axios({
          url: `/teams`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        // console.log(data);
        this.allTeams = data?.data && { ...data.data };
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    toggleActions(event, id) {
      this.$refs.actionMenu.toggle(event);
      this.selectedRowId = id;
      setTimeout(() => {
        this.$refs.actionMenu.hide(event);
      }, 3000);
    },
  },
  created() {
    this.onGetTeams();
  },
};
</script>

<style scoped></style>
