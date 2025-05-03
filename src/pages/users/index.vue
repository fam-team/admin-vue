<template>
  <div class="grid grid-cols-1 gap-6">
    <div class="w-full flex justify-between items-center">
      <div class="font-bold text-primary text-2xl">Users</div>
      <Button
        v-if="myRole != 'Member'"
        label="Add User"
        size="small"
        @click="$router.push({ path: `/user/add` })"
      />
    </div>

    <div class="card p-6 rounded-xl shadow-md">
      <DataTable
        :value="allUsers?.docs && [...allUsers.docs]"
        tableStyle="min-width: 50rem"
        :rowHover="true"
        :loading="loadings.users"
      >
        <template #empty>
          <div class="h-[4rem] flex justify-center items-center">
            No users found.
          </div>
        </template>

        <Column field="username" header="User Name"></Column>
        <Column field="fullname" header="Name"></Column>

        <Column field="role" header="Role"></Column>
        <!-- <Column header="Phone Number"> 
          <template #body="slotProps">
            <div>
              {{
                slotProps?.data?.phoneNumber
                  ? `+91 ${slotProps.data.phoneNumber}`
                  : `-`
              }}
            </div>
          </template>
        </Column> -->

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
        :rows="allUsers.limit"
        :totalRecords="allUsers.totalDocs"
        :totalPages="allUsers.totalPages"
        @page="onChangePage($event)"
      ></Paginator>
    </div>
  </div>
</template>

<script>
import { storeToRefs } from "pinia";
import { useUser } from "@/stores/user";
// import debounce from "debounce";
export default {
  setup() {
    let userStore = useUser();
    let { myRole } = storeToRefs(userStore);
    return { myRole };
  },
  data() {
    return {
      allUsers: {},
      items: [
        {
          label: "View",
          icon: "pi pi-eye",
          command: () => {
            this.$router.push({
              path: `/user/${this.selectedRowId}`,
            });
          },
        },
        {
          label: "Edit",
          icon: "pi pi-pencil",
          command: () => {
            this.$router.push({ path: `/user/edit/${this.selectedRowId}` });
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
      loadings: {
        users: false,
      },
      filterData: {
        page: 1,
      },
    };
  },
  methods: {
    async onGetAllUsers() {
      if (this.filterData.page == 1) {
        this.loadings.users = true;
      }

      let params = Object.create({});
      params["page"] = this.filterData.page;

      try {
        let { data } = await this.$axios({
          url: `/users`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          params,
        });
        this.allUsers = data?.data && { ...data.data };
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        this.loadings.users = false;
      }
    },
    toggleActions(event, id) {
      this.$refs.actionMenu.toggle(event);
      this.selectedRowId = id;
      setTimeout(() => {
        this.$refs.actionMenu.hide(event);
      }, 3000);
    },
    async onChangePage({ page }) {
      let thiz = this;
      this.loadings.users = true;
      this.filterData.page = page += 1;
      setTimeout(async () => {
        await thiz.onGetAllUsers();
      }, 1000);
    },
  },
  async created() {
    await this.onGetAllUsers();
  },
};
</script>

<style scoped></style>
