<template>
  <div class="grid grid-cols-1 gap-6">
    <div class="w-full flex justify-between items-center mb-2">
      <div class="font-bold text-primary text-2xl">Tasks</div>
      <Button
        v-if="myRole != 'Member'"
        label="Add new task"
        size="small"
        @click="$router.push({ path: `/task/add` })"
      />
    </div>

    <div class="card p-6 rounded-xl shadow-md mb-0">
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
              :disabled="myRole == 'Member'"
            />
            <label for="in_label">Team</label>
          </FloatLabel>
        </div>
        <div class="" v-if="myRole != 'Member'">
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
        <!-- <div class="">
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
        </div> -->
        <!-- <div class="">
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
        </div> -->
      </div>
    </div>

    <div class="card p-6 rounded-xl shadow-md">
      <div
        class="flex w-full justify-center items-center flex-col gap-8"
        v-if="!task.team || !task.user"
      >
        <Image src="/images/tasks_background.svg" width="400" />
        <div class="flex flex-col items-center gap-4">
          <div class="font-bold text-primary text lg">Team Required</div>
          <div class="text-700 text-sm font-bold">
            Please select any one team along with user to get their specific
            task's.
          </div>
        </div>
      </div>

      <div class="" v-else>
        <DataTable
          :value="allTasks?.docs && [...allTasks.docs]"
          tableStyle="min-width: 50rem"
          dataKey="_id"
          :rowHover="true"
          :loading="loadings.tasks"
        >
          <template #empty>
            <div class="h-[4rem] flex justify-center items-center">
              No tasks found.
            </div>
          </template>
          <Column header="Name">
                <template #body="slotProps">
                <div>
                    {{ slotProps?.data?.user?.fullname || '-' }}
                </div>
                </template>
          </Column>
          <Column field="name" header="Task Name"></Column>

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
                  slotProps?.data?.completedDate
                    ? onFormatDate(slotProps.data.completedDate)
                    : `-`
                }}
              </div>
            </template>
          </Column>

          <!-- <Column header="Online Test">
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
          </Column> -->

          <Column header="Evaluation Status">
            <template #body="slotProps">
              <Badge
                v-if="slotProps?.data?.evaluated"
                :value="slotProps.data.evaluated.type"
                :severity="
                  slotProps?.data?.evaluated?.type == 'Needs Work'
                    ? 'danger'
                    : slotProps?.data?.evaluated?.type == 'Improve Next'
                    ? 'warn'
                    : slotProps?.data?.evaluated?.type == 'Not Yet Started'
                    ? 'info'
                    : 'success'
                "
              ></Badge>
            </template>
          </Column>
            <!-- New Task Mark Column -->
          <Column header="Task Mark">
              <template #body="slotProps">
                <div class="relative flex items-center">
                  <!-- Task Mark Value -->
                  <span>{{ slotProps?.data?.taskMark || 'Not Evaluated' }}</span>

                  <!-- Information Icon -->
                            <i
                              class="pi pi-info-circle ml-2 cursor-pointer text-primary"
                              @click="togglePopup(slotProps.data._id)"
                            ></i>

                            <!-- Popup -->
                            <div
                              v-if="visiblePopupId === slotProps.data._id"
                              class="absolute left-0 top-full mt-2 p-2 b                                                                                                                                                                             g-gray-800 text-white text-sm rounded shadow-lg"
                              style="z-index: 10; white-space: nowrap;"
                            >
                              <div><strong>Needs Work (-10) :</strong> {{ slotProps?.data?.needsWork || 0 }}</div>
                              <div><strong>Improve Next (-5) :</strong> {{ slotProps?.data?.improveNext || 0 }}</div>
                              <div><strong>Date Delay Count (-1) :</strong> {{ getDateDelayCount(slotProps.data) }}</div>
                            </div>
                          </div>
              </template>
          </Column>
          <Column header="Actions" class="w-1">
            <template #body="slotProps">
              <template v-if="myRole == 'Member'">
                <!-- @click="modals.task = !modals.task" -->
                <Button
                  type="button"
                  icon="pi pi-fw pi-pencil"
                  @click="onShowTaskModal(slotProps.data)"
                  size="small"
                  severity="secondary"
                  text
                />
              </template>
              <template v-else>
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
            </template>
          </Column>
        </DataTable>
        <Paginator
          v-if="allTasks.totalDocs"
          :rows="allTasks.limit"
          :totalRecords="allTasks.totalDocs"
          :totalPages="allTasks.totalPages"
          @page="onChangePage($event)"
        ></Paginator>
      </div>
    </div>

    <Dialog
      :visible="modals.task"
      modal
      :header="'Update My Task'"
      :style="{ width: '40rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :draggable="false"
      :closable="false"
    >
      <v-form @submit="onUpdateTaskStatus">
        <div class="flex flex-col gap-4">
          <div class="text-sm">Select one or more members to this team</div>

          <IftaLabel>
            <v-field
              name="Status"
              v-slot="{ value, handleChange, errors }"
              :rules="{ required: true }"
            >
              <Select
                id="in_label"
                v-model="taskUpdate.status"
                :options="status"
                :optionLabel="'label'"
                :optionValue="'_id'"
                filter
                :maxSelectedLabels="3"
                :modelValue="value"
                @update:modelValue="handleChange"
                class="w-full"
              />
              <label for="in_label">Task Status</label>
              <v-message name="Status" as="span" class="text-sm text-red-600">{{
                errors[0]
              }}</v-message>
            </v-field>
          </IftaLabel>
<!-- 
          <IftaLabel>
            <v-field
              name="Online Status"
              v-slot="{ value, handleChange, errors }"
              :rules="{ required: false }"
            >
              <Select
                id="in_label"
                v-model="taskUpdate.onlineTestStatus"
                :options="status"
                :optionLabel="'label'"
                :optionValue="'_id'"
                filter
                :maxSelectedLabels="3"
                :modelValue="value"
                @update:modelValue="handleChange"
                class="w-full"
              />
              <label for="in_label">Online Test Status</label>
              <v-message
                name="Online Status"
                as="span"
                class="text-sm text-red-600"
                >{{ errors[0] }}</v-message
              >
            </v-field>
          </IftaLabel> -->

          <Button
            label="Submit"
            type="submit"
            :class="'!hidden'"
            ref="taskUpdateBtn"
          />
        </div>
      </v-form>

      <template #footer>
        <div class="flex gap-6">
          <Button
            label="Close"
            rounded
            severity="secondary"
            :class="'!text-sm !px-8'"
            @click="modals.task = !modals.task"
          />
          <Button
            label="Confirm assign"
            :class="'!text-sm !px-8'"
            @click="$refs.taskUpdateBtn.$el.click()"
            :loading="loadings.taskUpdate"
            rounded
          />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script>
import { useUser } from "@/stores/user.js";
import { storeToRefs } from "pinia";
import moment from "moment";

export default {
  setup() {
    let userStore = useUser();
    let { myTeams, myRole, user, primaryTeam } = storeToRefs(userStore);
    return { myTeams, myRole, primaryTeam, user, userStore };
  },
  data() {
    return {
      visiblePopupId: null, 
      allTasks: {},
      isUserSelected: false,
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
      loadings: {
        tasks: false,
        status: false,
        evaluatededs: false,
        taskUpdate: false,
      },
      task: {
        team: null,
        status: null,
        teamMembers: [],
        user: null,
      },
      modals: {
        task: false,
      },
      taskUpdate: {
        status: null,
        onlineTestStatus: null,

      },
      filterData: {
        page: 1,
      },
      selectedTask: null,
    };
  },
  watch: {
    "task.team": {
      async handler(newValue, oldValue) {
        if (newValue) {
          let teamId = this.myTeams.find((item) => item.team._id == newValue);

          if (teamId?.team?._id) {
            // this.task.user = null;
            await this.onGetTeamMembers({ id: teamId.team._id });
          }
        }
      },
      deep: true,
    },
    "task.user": {
    async handler(newValue, oldValue) {
      if (newValue && null !== oldValue) {
       this.allTasks = {};
      this.isUserSelected = true;
      await this.onGetTasks();
    } else {
      this.isUserSelected = false;
    }
    },
    deep: true,
  },
    // "task.status": {
    //   async handler(newValue, oldValue) {
    //     if (newValue) {
    //       await this.onGetTasks();
    //     }
    //   },
    //   deep: true,
    // },
    "modals.task": {
      handler(newValue) {
        if (!newValue) {
          // console.log(newValue);
          this.selectedTask = null;
          this.taskUpdate.status = null;
          this.taskUpdate.onlineTestStatus = null;
        }
      },
      deep: true,
    },
  },
  methods: {
    handleOutsideClick(event) {
    const popup = event.target.closest(".relative");
    if (!popup) {
      this.visiblePopupId = null; // Close the popup if clicked outside
    }
  },
    togglePopup(taskId) {
      // Toggle the popup visibility for the clicked task
      this.visiblePopupId = this.visiblePopupId === taskId ? null : taskId;
    },
    getDateDelayCount(task) {
      if (!task.createdDate || !task.completedDate) return 0;

      const createdDate = new Date(task.createdDate);
      const completedDate = new Date(task.completedDate);

      // Normalize dates to remove time
      createdDate.setHours(0, 0, 0, 0);
      completedDate.setHours(0, 0, 0, 0);

      const timeDifference = completedDate - createdDate; // Difference in milliseconds
      const dayDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24)); // Convert to days

      return dayDifference > 10 ? dayDifference - 10 : 0; // Days beyond the 10-day threshold
    },
    onFormatDate(date) {
      return date ? moment(date).format("ddd, MMMM D, YYYY") : "-";
    },
    onClickTaskUpdateBtn() {
      console.log(this.$refs.taskUpdateBtn.$el.click());
    },
    onShowTaskModal(task) {
      this.modals.task = !this.modals.task;
      this.selectedTask = task;
    },
    async onGetTasks() {
        console.log("called gettask");
      if (this.filterData.page == 1) {
        this.loadings.tasks = true;
      }

      let params = Object.create({});
      params["page"] = this.filterData.page;

      if (this.task.team) {
        params["team"] = this.task.team;
      }
      params["status"] = '67cfc803ed0e86f58fe51837'; // completed
      params["evaluated"] = '681471f0354a5ea38cc89cee'; // completed
      if (this.isUserSelected) {
        console.log("isUserSelected true : ", this.task.user);
    params["user"] = this.task.user;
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
        console.log("Raja All Task : ", this.allTasks);
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        this.loadings.tasks = false;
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
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onChangePage({ page }) {
      let thiz = this;
      this.loadings.tasks = true;
      this.filterData.page = page += 1;
      setTimeout(async () => {
        await thiz.onGetTasks();
      }, 1000);
    },
    async onUpdateTaskStatus() {
      this.loadings.taskUpdate = true;
      this.task.completedDate = new Date();
      try {
        let { data } = await this.$axios({
          url: `/user-task-update/${this.selectedTask._id}`,
          method: "PATCH",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: {
            ...this.taskUpdate,
            team: this.task.team,
          },
        });
        await this.onGetTasks();
      } catch (error) {
        this.$toast.add({
          severity: "error",
          summary: error.response?.data?.title,
          detail: error?.response?.data?.description,
          life: 2000,
        });
        console.error(`Error : ${error}`);
      } finally {
        this.modals.task = !this.modals.task;
        this.loadings.taskUpdate = false;
      }
    },
  },
  async created() {
    await this.onGetAllStatus();
  },
  mounted() {
    this.task.user = this.user?._id && this.user._id;
    console.log("Primary task user : ", this.task.user);

    this.task.team = this.primaryTeam?._id && this.primaryTeam._id;
    document.addEventListener("click", this.handleOutsideClick);
  },
  beforeUnmount() {
  document.removeEventListener("click", this.handleOutsideClick);
},
};
</script>

<style scoped>
/* Style for the popup */
.relative .absolute {
  position: absolute;
  top: 50%; /* Align the popup vertically with the icon */
  right: 100%; /* Position the popup to the left of the icon */
  transform: translateX(-119%) translateY(-76%); /* Center the popup vertically relative to the icon */
  margin-right: -12.5rem; /* Add spacing between the popup and the icon */
  padding: 1rem; /* Increase padding for better spacing */
  background-color: #1f2937; /* Dark gray background */
  color: #ffffff; /* White text color */
  font-size: 0.875rem; /* Small text size */
  border-radius: 0.5rem; /* Rounded corners */
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Subtle shadow */
  z-index: 10; /* Ensure the popup appears above other elements */
  white-space: normal; /* Allow text wrapping if needed */
  width: auto; /* Automatically adjust width based on content */
  max-width: 300px; /* Set a maximum width to prevent it from being too wide */
  text-align: left; /* Align text to the left */
  word-wrap: break-word; /* Break long words if necessary */
}
</style>