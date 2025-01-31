<template>
  <div class="grid grid-cols-1 gap-6">
    <div class="w-full flex justify-between items-center">
      <div class="font-bold text-primary text-2xl">Tasks</div>
      <Button
        label="Add new task"
        size="small"
        @click="$router.push({ path: `/task/add` })"
      />
    </div>

    <div class="card p-6 rounded-xl shadow-md">
      <div class="flex gap-2 mb-4">
        <Image src="/images/filters-svgrepo.png" width="20" />
        <div class="font-bold text-lg">Filters</div>
      </div>
      <div class="grid grid-cols-4 gap-4">
        <div class="">
          <FloatLabel class="w-full" variant="in">
            <Select
              id="in_label"
              v-model="task.team"
              :options="myTeams"
              :optionLabel="'team.name'"
              :optionValue="'team._id'"
              filter
              :maxSelectedLabels="3"
              class="w-full"
              :modelValue="value"
              @update:modelValue="handleChange"
            />
            <label for="in_label">Team</label>
          </FloatLabel>
        </div>
        <div class="">
          <FloatLabel class="w-full" variant="in">
            <Select
              id="in_label"
              v-model="task.user"
              :options="task.teamMembers"
              :optionLabel="'user.fullname'"
              :optionValue="'user._id'"
              filter
              :maxSelectedLabels="3"
              class="w-full"
            />
            <label for="in_label">User</label>
          </FloatLabel>
        </div>
        <div class="">
          <FloatLabel class="w-full" variant="in">
            <Select
              id="status"
              v-model="task.status"
              :options="status"
              :optionLabel="'label'"
              :optionValue="'_id'"
              filter
              :maxSelectedLabels="3"
              class="w-full"
            />
            <label for="status">Status</label>
          </FloatLabel>
        </div>
        <div class="">
          <IftaLabel>
            <InputText
              id="Name"
              name="Name"
              v-model="task.name"
              :modelValue="value"
              @update:modelValue="handleChange"
              :class="'w-full'"
            />
            <label for="Name">Search by name</label>
          </IftaLabel>
        </div>
      </div>
    </div>

    <div class="card p-6 rounded-xl shadow-md">
      <DataTable
        :value="allTasks?.docs && [...allTasks.docs]"
        tableStyle="min-width: 50rem"
        dataKey="_id"
        :rowHover="true"
        :loading="loading.tasks"
      >
        <template #empty>
          <div class="h-[4rem] flex justify-center items-center">
            No admins found.
          </div>
        </template>

        <Column field="name" header="Task Name"></Column>

        <!-- <Column header="Team">
          <template #body="slotProps">
            <div>
              {{ slotProps?.data?.team?.name && slotProps.data.team.name }}
            </div>
          </template>
        </Column> -->

        <Column header="Created Date">
          <template #body="slotProps">
            <div>
              {{
                slotProps?.data?.createdDate
                  ? onFormatDate(slotProps.data.createdDate)
                  : `-`
              }}
            </div>
          </template>
        </Column>

        <Column header="Status">
          <template #body="slotProps">
            <Badge
              v-if="slotProps?.data?.status"
              :value="slotProps.data.status.label"
              :severity="
                slotProps?.data?.status?.label == 'Pending'
                  ? 'danger'
                  : 'success'
              "
            ></Badge>
          </template>
        </Column>

        <Column header="Task Completed Date">
          <template #body="slotProps">
            <div>
              {{
                slotProps?.data?.createdDate
                  ? onFormatDate(slotProps.data.createdDate)
                  : `-`
              }}
            </div>
          </template>
        </Column>

        <Column header="Online Test">
          <template #body="slotProps">
            <Badge
              v-if="slotProps?.data?.onlineTestStatus"
              :value="slotProps.data.onlineTestStatus.label"
              :severity="
                slotProps?.data?.onlineTestStatus?.label == 'Pending'
                  ? 'danger'
                  : 'success'
              "
            ></Badge>
          </template>
        </Column>

        <Column header="Evaluated">
          <template #body="slotProps">
            <Badge
              v-if="slotProps?.data?.evaluated"
              :value="slotProps.data.evaluated.type"
              :severity="
                slotProps?.data?.evaluated?.type == 'Needs Work'
                  ? 'danger'
                  : slotProps?.data?.evaluated?.type == 'Improve Next'
                  ? 'warn'
                  : 'success'
              "
            ></Badge>
          </template>
        </Column>

        <!-- <Column header="Assign To">
          <template #body="slotProps">
            <div>
              {{
                slotProps?.data?.user?.fullname &&
                `${slotProps.data.user.fullname}`
              }}
            </div>
          </template>
        </Column> -->

        <!-- <Column header="Created Date">
          <template #body="slotProps">
            <div>
              {{
                slotProps?.data?.createdDate
                  ? onFormatDate(slotProps.data.createdDate)
                  : `-`
              }}
            </div>
          </template>
        </Column>

        <Column header="Task Completed Date">
          <template #body="slotProps">
            <div>
              {{
                slotProps?.data?.createdDate
                  ? onFormatDate(slotProps.data.createdDate)
                  : `-`
              }}
            </div>
          </template>
        </Column>

        <Column header="Evaluated">
          <template #body="slotProps">
            <Badge
              v-if="slotProps?.data?.evaluated"
              :value="slotProps.data.evaluated.type"
              :severity="
                slotProps?.data?.evaluated?.type == 'Needs Work'
                  ? 'danger'
                  : slotProps?.data?.evaluated?.type == 'Improve Next'
                  ? 'warning'
                  : 'success'
              "
            ></Badge>
          </template>
        </Column>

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
        </Column> -->

        <Column header="Actions" class="w-1">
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
        :rows="allTasks.limit"
        :totalRecords="allTasks.totalDocs"
        :totalPages="allTasks.totalPages"
        @page="getPage($event)"
      ></Paginator>
    </div>
  </div>
</template>

<script>
import { useUser } from "@/stores/user.js";
import { storeToRefs } from "pinia";
import moment from "moment";
export default {
  setup() {
    let userStore = useUser();
    let { myTeams } = storeToRefs(userStore);
    return { myTeams, userStore };
  },
  data() {
    return {
      allTasks: {},
      items: [
        {
          label: "View",
          icon: "pi pi-eye",
          command: () => {
            this.$router.push({
              path: `/task/${this.selectedRowId}`,
            });
          },
        },
        {
          label: "Edit",
          icon: "pi pi-pencil",
          command: () => {
            this.$router.push({ path: `/task/edit/${this.selectedRowId}` });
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
      status: [],
      evaluatededs: [],
      loading: {
        tasks: false,
        status: false,
        evaluatededs: false,
      },
      task: {
        team: null,
        status: null,
        teamMembers: [],
        user: null,
      },
    };
  },
  watch: {
    "task.team": {
      async handler(newValue, oldValue) {
        if (newValue) {
          let teamId = this.myTeams.find((item) => item.team._id == newValue);

          if (teamId?.team?._id) {
            await this.onGetTeamMembers({ id: teamId.team._id });
          }
        }
      },
      deep: true,
    },
    "task.user": {
      async handler(newValue, oldValue) {
        if (newValue) {
          console.log(newValue);
          // let teamId = this.myTeams.find((item) => item.team._id == newValue);
          // this.task.user = newValue;
          await this.onGetTasks();
          // if (teamId?.team?._id) {
          // }
          // await this.onGetTeamMembers({ id: newValue });
        }
      },
      deep: true,
    },
    "task.status": {
      async handler(newValue, oldValue) {
        if (newValue) {
          console.log(newValue);
          // let teamId = this.myTeams.find((item) => item.team._id == newValue);
          // this.task.user = newValue;
          await this.onGetTasks();
          // if (teamId?.team?._id) {
          // }
          // await this.onGetTeamMembers({ id: newValue });
        }
      },
      deep: true,
    },
  },
  methods: {
    onFormatDate(date) {
      return date ? moment(date).format("ddd, MMMM D, YYYY") : "-";
    },
    async onGetTasks() {
      this.loading.tasks = true;
      let params = Object.create({});

      if (this.task.team) {
        params["team"] = this.task.team;
      }

      if (this.task.user) {
        params["user"] = this.task.user;
      }

      if (this.task.status) {
        params["status"] = this.task.status;
      }

      try {
        let { data } = await this.$axios({
          url: `/tasks`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          params,
        });
        this.allTasks = data?.data && { ...data.data };
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        this.loading.tasks = false;
      }
    },
    toggleActions(event, id) {
      this.$refs.actionMenu.toggle(event);
      this.selectedRowId = id;
      setTimeout(() => {
        this.$refs.actionMenu.hide(event);
      }, 3000);
    },
    async onGetAllStatus() {
      try {
        let { data } = await this.$axios({
          url: `/statuses`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.status = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        await this.onGetAllEvaluateds();
      }
    },
    async onGetAllEvaluateds() {
      try {
        let { data } = await this.$axios({
          url: `/evaluatedes`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.evaluatededs = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        await this.onGetTasks();
      }
    },
    async onGetTeamMembers({ id }) {
      try {
        let { data } = await this.$axios({
          url: `/team-user/${id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          params: {
            type: "Member",
          },
        });
        this.task.teamMembers = data?.data && [...data.data];
        await this.onGetTasks();
        console.log("Data : ", data);
      } catch (error) {
        console.error("Error : ", error);
      }
    },
  },
  async created() {
    await this.onGetAllStatus();
    // await this.onGetTasks();
  },
};
</script>

<style scoped></style>
