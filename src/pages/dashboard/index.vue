<script>
import { CountUp } from "countup.js";
import { useUser } from "@/stores/user";
import { storeToRefs } from "pinia";
import moment from "moment";
export default {
  setup() {
    const userStore = useUser();
    const { user, primaryTeam, myTeams } = storeToRefs(userStore);

    return { user, primaryTeam, myTeams };
  },
  async created() {
    await this.onGetTasksCount();
    await this.onGetTeamChart();
    await this.onGetTeamMembers();
  },
  data() {
    return {
      tasksCount: {},
      filter: {
        task: {
          team: null,
        },
      },
      modals: {
        team: false,
      },
      recentTasks: [],
      teamCharts: {},
      teamChart: {},
      teamMembers: [],
    };
  },
  watch: {
    tasksCount: {
      handler(newValue) {
        if (newValue && Object.keys(newValue).length) {
          const totalTasks = new CountUp("totalTasks", newValue.totalTasks, {
            startVal: 0,
            duration: 4,
          });

          totalTasks.start();

          const completedTasks = new CountUp(
            "completedTasks",
            newValue.completedTasks,
            {
              startVal: 0,
              duration: 4,
            }
          );

          completedTasks.start();

          const pendingTasks = new CountUp(
            "pendingTasks",
            newValue.pendingTasks,
            {
              startVal: 0,
              duration: 4,
            }
          );

          pendingTasks.start();
        }
      },
      deep: true,
    },
    "primaryTeam._id": {
      async handler(newValue) {
        if (newValue) {
          await this.onGetRecentTasks({ _id: newValue });
        }
      },
      immediate: true,
    },
    teamCharts: {
      handler(newValue) {
        if (Object.keys(newValue.chart).length) {
          this.teamChart["options"] = {
            chart: {
              id: "teamChart",
            },
            xaxis: {
              categories: [...newValue.chart.labels],
            },
          };

          this.teamChart["series"] = [
            {
              name: "Count",
              data: [...newValue.chart.values],
            },
          ];
        }
      },
    },
  },
  methods: {
    async onGetTasksCount() {
      try {
        let { data } = await this.$axios({
          url: `/dashboard-task-count`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.tasksCount = data?.data && { ...data.data };
        // console.log("Data : ", data);
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onGetRecentTasks({ _id }) {
      try {
        let { data } = await this.$axios({
          url: `/recent-tasks/${_id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        // console.log("recent tasks : ", data);
        this.recentTasks = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onGetTeamChart() {
      try {
        let { data } = await this.$axios({
          url: `/dashboard-team-chart/${this.primaryTeam._id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.teamCharts = data?.data && { ...data.data };
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onGetTeamMembers() {
      try {
        let { data } = await this.$axios({
          url: `/dashboard-team-members/${this.primaryTeam._id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });

        let thiz = this;

        this.teamMembers = data?.data && [...data.data];

        this.$socket.emit("isOnline", {
          isOnline: window.navigator.onLine,
          _id: this.user._id,
        });

        let user_ids = this.teamMembers.map(
          (user) => user?.user?._id && user.user._id
        );

        this.$socket.emit("getOnlineUsers", { user_ids });

        let onlineUsers = [];

        this.$socket.on("onlineUsers", function (res) {
          console.log("id:", res);
          // thiz.teamMembers[0].user.isOnline = true;
          // console.log("team : ", thiz.teamMembers);

          for (let [index, member] of thiz.teamMembers.entries()) {
            console.log(index);
            console.log(member);
            thiz.teamMembers[index].user = res[index];
          }

          return (onlineUsers = [...res]);
        });

        console.log(onlineUsers);

        // this.teamMembers.forEach((item, index) => {
        //   if (item?.user?._id == onlineUsers[index]._id) {
        //     return {
        //       ...item,
        //       user: { ...item.user, isOnline: onlineUsers[index].isOnline },
        //     };
        //   }
        // });
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    onFormatDate(date) {
      return date ? moment(date).format("MMM D, YYYY") : "-";
    },
  },
};
</script>

<template>
  <div class="">
    <!-- <FloatingConfigurator /> -->
    <div class="font-bold text-2xl mb-6">Welcome {{ user.fullname }}</div>

    <div class="grid grid-cols-3 gap-4 w-full mb-8">
      <div class="card !mb-0 shadow-md flex rounded-xl">
        <div class="w-1/3 flex justify-center">
          <div
            class="bg-blue-200 p-4 w-[6rem] h-[6rem] flex justify-center items-center rounded-3xl border shadow-xl"
          >
            <Image src="/icons/total-task-icon.png" width="40" />
          </div>
        </div>
        <div class="w-2/3 flex flex-col h-full justify-between">
          <div class="text-sm">Total Tasks</div>
          <div class="text-5xl font-bold" id="totalTasks"></div>
        </div>
      </div>
      <div class="card !mb-0 shadow-md flex rounded-xl">
        <div class="w-1/3 flex justify-center">
          <div
            class="bg-green-200 p-4 w-[6rem] h-[6rem] flex justify-center items-center rounded-3xl border shadow-xl"
          >
            <Image src="/icons/completed-task-icon.png" width="46" />
          </div>
        </div>
        <div class="w-2/3 flex flex-col h-full justify-between">
          <div class="text-sm">Completed Tasks</div>
          <div class="text-5xl font-bold" id="completedTasks"></div>
        </div>
      </div>
      <div class="card !mb-0 shadow-md flex rounded-xl">
        <div class="w-1/3 flex justify-center">
          <div
            class="bg-red-200 p-4 w-[6rem] h-[6rem] flex justify-center items-center rounded-3xl border shadow-xl"
          >
            <Image src="/icons/pending-task-icon.png" width="32" />
          </div>
        </div>
        <div class="w-2/3 flex flex-col h-full justify-between">
          <div class="text-sm">Pending Tasks</div>
          <div class="text-5xl font-bold" id="pendingTasks"></div>
        </div>
      </div>
    </div>

    <div class="flex gap-6 mb-8" v-if="primaryTeam">
      <div class="card p-6 mb-0 shadow-md rounded-2xl w-3/5">
        <div class="text-xl font-bold text-center mb-4">Recent Tasks</div>

        <!-- <Divider /> -->

        <div class="text-primary text-xl font-bold mb-6">
          {{ primaryTeam.name }}
        </div>

        <!-- tableStyle=" overflow-x: hidden !important" -->
        <DataTable
          :value="recentTasks.length && [...recentTasks]"
          dataKey="_id"
          :rowHover="true"
        >
          <!-- :loading="loading.tasks" -->
          <template #empty>
            <div class="h-[4rem] flex justify-center items-center">
              No tasks found.
            </div>
          </template>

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
        </DataTable>
      </div>
      <div class="card p-6 mb-0 shadow-md rounded-2xl w-2/5">
        <div class="font-bold text-xl text-center">Team Staticstics</div>
        <apexchart
          class="w-full h-full"
          type="bar"
          :options="teamChart.options"
          :series="teamChart.series"
        ></apexchart>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <div class="card p-6 mb-0 shadow-md rounded-xl"></div>
      <div class="card p-6 mb-0 shadow-md rounded-xl"></div>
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
      <div class="flex justify-between">
        <div class="w-1/2">
          <FloatLabel class="w-full" variant="in">
            <Select
              id="team"
              v-model="filter.task.team"
              :options="myTeams"
              :optionLabel="'team.name'"
              :optionValue="'team._id'"
              filter
              :maxSelectedLabels="3"
              class="w-full"
              :modelValue="value"
              @update:modelValue="handleChange"
            />
            <label for="team">Team</label>
          </FloatLabel>
        </div>
      </div>
    </Dialog>
  </div>
</template>

<style lang="scss" scoped></style>
