<template>
  <div class="grid gap-6">
    <div class="col-12 w-full flex justify-between items-center">
      <div class="font-bold text-primary text-2xl">
        {{ formType == "add" ? `Create` : `Update` }} Task
      </div>
      <Button label="Go back" size="small" @click="$router.go(-1)" />
    </div>

    <div class="card shadow-md p-8">
      <v-form ref="taskForm" :autoComplete="'off'" @submit="onHandleSubmit">
        <div class="card">
          <div class="font-bold text-primary">Task Info</div>

          <Divider :class="'!mb-8'" />

          <div class="grid grid-cols-2 gap-4">
            <div class="">
              <IftaLabel>
                <v-field
                  name="Name"
                  v-slot="{ value, handleChange, errors }"
                  :rules="{ required: true }"
                >
                  <InputText
                    id="Name"
                    name="Name"
                    v-model="task.name"
                    :modelValue="value"
                    @update:modelValue="handleChange"
                    :class="'w-full'"
                  />
                  <label for="Name">Name</label>

                  <v-message
                    name="Name"
                    as="span"
                    class="text-sm text-red-600"
                    >{{ errors[0] }}</v-message
                  >
                </v-field>
              </IftaLabel>
            </div>

            <div class="">
              <IftaLabel>
                <InputText
                  id="Description"
                  name="Description"
                  v-model="task.description"
                  :class="'w-full'"
                />
                <label for="Description">Short Description</label>
              </IftaLabel>
            </div>

            <div class="">
              <v-field
                name="Status"
                v-slot="{ value, handleChange, errors }"
                :rules="{ required: true }"
              >
                <FloatLabel class="w-full" variant="in">
                  <Select
                    id="status"
                    v-model="task.status"
                    :options="options.status"
                    :optionLabel="'label'"
                    :optionValue="'_id'"
                    filter
                    :modelValue="value"
                    @update:modelValue="handleChange"
                    class="w-full"
                  />
                  <label for="status">Status</label>
                </FloatLabel>
                <v-message
                  name="Status"
                  as="span"
                  class="text-sm text-red-600"
                  >{{ errors[0] }}</v-message
                >
              </v-field>
            </div>

            <div class="">
              <v-field
                name="Created Date"
                v-slot="{ value, handleChange, errors }"
                :rules="{ required: true }"
              >
                <DatePicker
                  v-model="task.createdDate"
                  placeholder="Created Date"
                  class="!w-full"
                  :inputClass="'!w-full !py-4'"
                  :value="value"
                  @update:modelValue="handleChange"
                  dateFormat="mm/dd/yy"
                />

                <v-message
                  name="Created Date"
                  as="span"
                  class="text-sm text-red-600"
                >
                  {{ errors[0] }}
                </v-message>
              </v-field>
            </div>

            <div class="">
              <v-field
                name="Team"
                v-slot="{ value, handleChange, errors }"
                :rules="{ required: true }"
              >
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
                  <label for="in_label">My Teams</label>
                </FloatLabel>
                <v-message name="Team" as="span" class="text-sm text-red-600">
                  {{ errors[0] }}
                </v-message>
              </v-field>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 mt-10" v-if="formType === 'add' && teamMembers.length">
            <div
              class="!p-6 !flex shadow-lg rounded-xl items-center justify-between"
              v-for="member in teamMembers"
              v-bind:key="member._id"
            >
              <div class="flex gap-3 items-center">
                <Image src="/images/user-svgrepo.png" width="30" />
                <div class="text-sm font-bold">
                  {{ member?.user?.fullname }}
                </div>
              </div>
              <div class="text-sm">@{{ member?.user?.username }}</div>
            </div>
          </div>
        </div>

        <!-- <div class="card">
          <div class="font-bold text-primary">Online Test Info</div>

          <Divider :class="'!mb-8'" />

          <div class="grid grid-cols-2 gap-4">
            <div class="">
              <IftaLabel>
                <InputText
                  id="testResult"
                  name="testResult"
                  v-model="task.onlineTestResult"
                  :modelValue="value"
                  @update:modelValue="handleChange"
                  :class="'w-full'"
                />
                <label for="testResult">Name</label>
              </IftaLabel>
            </div>

            <div class="">
              <FloatLabel class="w-full" variant="in">
                <Select
                  id="onlineStatus"
                  v-model="task.onlineTestStatus"
                  :options="options.status"
                  :optionLabel="'label'"
                  :optionValue="'_id'"
                  filter
                  :maxSelectedLabels="3"
                  class="w-full"
                />
                <label for="onlineStatus">Status</label>
              </FloatLabel>
            </div>

            <div class="">
              <DatePicker
                v-model="task.onlineCompletedDate"
                placeholder="Completed Date"
                class="!w-full"
                :inputClass="'!w-full !py-4'"
              />
            </div>
          </div>
        </div> -->

        <div class="card">
          <div class="mb-10">
            <div class="font-bold text-primary">Evaluation Info</div>

            <Divider :class="'!mb-8'" />

            <div class="grid grid-cols-2 gap-4">
              <div class="">
                <FloatLabel class="w-full" variant="in">
                  <Select
                    id="evaluated"
                    v-model="task.evaluated"
                    :options="options.evaluatededs"
                    :optionLabel="'type'"
                    :optionValue="'_id'"
                    filter
                    :maxSelectedLabels="3"
                    class="w-full"
                  />
                  <label for="evaluated">Evaluation Type</label>
                </FloatLabel>
              </div>

              <div class="">
                <DatePicker
                  v-model="task.onlineCompletedDate"
                  placeholder="Completed Date"
                  class="!w-full"
                  :inputClass="'!w-full !py-4'"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end">
          <Button
            :class="'!px-12 !text-sm !font-bold'"
            type="submit"
            rounded
            size="large"
            :label="formType == 'add' ? `Create` : `Update`"
          />
        </div>
      </v-form>
    </div>
  </div>
</template>

<script>
// Need to add middleware to redirect dashboard if user role is admin or member
import moment from "moment";
import { useUser } from "@/stores/user.js";
import { storeToRefs } from "pinia";
export default {
  setup() {
    let userStore = useUser();
    let { myTeams } = storeToRefs(userStore);
    return { myTeams, userStore };
  },
  props: {
    formType: {
      type: String,
      default: "add",
    },
    formID: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      schema: {
        Name: "required",
        "Online Test Result": "required",
        "Online Test Status": "required",
        Evaluated: "required",
        Team: "required",
        Status: "required",
        "Created Date": "required",
        // "Professional Status": "required",
        // "Phone Number": "required|min:10|max:10",
      },
      task: {
        name: null,
        description: null,
        createdDate: null,
        status: null,
        completedDate: null,
        onlineTestStatus: null,
        onlineCompletedDate: null,
        onlineTestResult: 0,
        evaluated: this.task?.evaluated?._id || '681471f0354a5ea38cc89cee',
        evaluationCompletedDate: new Date(),
        users: [],
        team: null,
      },
      options: {
        allUsers: [],
        status: [],
        evaluatededs: [],
      },
      teamMembers: [],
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
  },
  computed: {},
  async created() {
    await this.onGetAllUsers();
    await this.onGetAllStatus();
    await this.onGetAllEvaluateds();

    if (this.formType == "edit") {
      await this.onGetTask();
    }
  },
  methods: {
    async onGetAllUsers() {
      try {
        let { data } = await this.$axios({
          url: `/members`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        // console.log("Members : ", data);
        this.options.allUsers = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onAddTask() {
      this.task.users = this.teamMembers.map((member) => member?.user?._id);
      try {
        let { data } = await this.$axios({
          url: `/task`,
          method: "POST",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: { ...this.task },
        });
        console.log("New Task Data : ", data);
        this.$router.push({ path: `/tasks` });
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onUpdateTask() {
      try {
        let { data } = await this.$axios({
          url: `/task/${this.formID}`,
          method: "PATCH",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: { ...this.task },
        });
        this.$router.push({ path: `/tasks` });
      } catch (error) {
        console.error("Error : ", error);
      }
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
        this.options.status = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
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
        this.options.evaluatededs = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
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
        this.teamMembers = data?.data && [...data.data];
        console.log("Data : ", data);
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    onSetFormInitialValues() {
      if (this.formType == "edit") {
        this.$refs.usersForm.setFieldValue("User Name", this.user.username);
        this.$refs.usersForm.setFieldValue("Full Name", this.user.fullname);
        this.$refs.usersForm.setFieldValue(
          "Phone Number",
          this.user.phoneNumber
        );
      }
      this.$refs.usersForm.setFieldValue("Role", this.user.role);
      this.$refs.usersForm.setFieldValue(
        "Professional Status",
        this.user.professionalStatus
      );
    },
    async onHandleSubmit() {
      if (this.formType == "add") {
        await this.onAddTask();
      } else {
        await this.onUpdateTask();
      }
    },
    async onGetTask() {
      try {
        let { data } = await this.$axios({
          url: `/task/${this.$route.params.id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });

        if (data?.data) {
          let tasks = this.onSetTaskData({ task: { ...data.data } });
          this.task = tasks;
          console.log(tasks);
        }

        // this.task = data?.data && { ...data.data };
        // this.task["evaluated"] = this.task.evaluated._id;

        this.onSetTask();
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    onSetTaskData({ task }) {
      let data = Object.create({});
      data["name"] = task.name || null;
      data["description"] = task.description || null;
      data["status"] = task?.status?._id || null;
      data["completedDate"] = task?.completedDate || null;
      data["onlineTestStatus"] = task?.onlineTestStatus?._id || null;
      data["onlineCompletedDate"] = task?.onlineCompletedDate || null;
      data["onlineTestResult"] = task?.onlineTestResult || 0;
      data["evaluated"] = task?.evaluated?._id || null;
      data["evaluationCompletedDate"] = task?.evaluationCompletedDate || null;
      data["team"] = task?.team?._id || null;

      return data;
    },
    onSetTask() {
      this.task["createdDate"] = moment(this.task.createdDate).format("L");
      // this.task["status"] = this.task?.status && this.task.status;
      // this.task["team"] = this.task?.team?._id && this.task.team._id;

      this.$refs.taskForm.setFieldValue("Name", this.task.name);
      this.$refs.taskForm.setFieldValue("Created Date", this.task.createdDate);
      this.$refs.taskForm.setFieldValue("Status", this.task.status);
      this.$refs.taskForm.setFieldValue("Team", this.task.team);
      this.$refs.taskForm.setFieldValue(
        "Online Test Result",
        this.task.onlineTestResult
      );
      this.$refs.taskForm.setFieldValue(
        "Online Test Status",
        this.task.onlineTestStatus
      );
    },
  },
};
</script>

<style scoped></style>
