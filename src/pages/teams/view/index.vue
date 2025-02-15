<template>
  <div class="card p-8">
    <div class="flex justify-between mb-8">
      <div class="flex flex-col gap-3">
        <div class="text-2xl font-bold text-primary">
          {{ team?.name || "Team" }}
        </div>
        <div class="text-sm">{{ team?.description || null }}</div>
      </div>
      <div class="flex flex-col gap-2">
        <div class="text-primary underline text-sm font-bold">Created by:</div>
        <div class="font-bold">{{ team?.createdBy?.fullname }}</div>
        <div
          class="text-[#FFD700] text-md font-bold bg-black px-4 py-1 rounded-2xl"
        >
          {{ team?.createdBy?.username && `@ ${team.createdBy.username}` }}
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-3 text-sm mb-6">
      <div class="">Created On : {{ formattedDate(team.createdAt) }}</div>
      <div class="">Last Updated On : {{ formattedDate(team.updatedAt) }}</div>
    </div>

    <div
      class="card p-6 shadow-xl rounded-xl border"
      v-if="team?.technologies && team.technologies.length"
    >
      <div class="text-center font-bold text-primary">
        {{ `Technologies (${team.technologies.length})` }}
      </div>

      <Accordion value="0">
        <AccordionPanel
          v-for="technology in team.technologies"
          :key="technology._id"
          :value="technology._id"
        >
          <AccordionHeader>{{ technology.name }}</AccordionHeader>
          <AccordionContent>
            <div class="card p-4 bg-gray-100 rounded-xl">
              <DataTable
                :value="technology?.resources && [...technology.resources]"
                tableStyle="min-width: 50rem"
                :rowHover="true"
              >
                <template #empty>
                  <div class="h-[4rem] flex justify-center items-center">
                    No resources found.
                  </div>
                </template>

                <Column field="title" header="Title"></Column>

                <Column header="Link">
                  <template #body="slotProps">
                    <div v-if="slotProps?.data?.link">
                      <a
                        :href="slotProps.data.link"
                        class="cursor-pointer"
                        target="_blank"
                        >{{ slotProps.data.link }}</a
                      >
                    </div>
                  </template>
                </Column>

                <Column header="Type">
                  <template #body="slotProps">
                    <div v-if="slotProps?.data?.type">
                      <div
                        v-if="slotProps.data.type == 'Online'"
                        class="flex gap-2"
                      >
                        <Image src="/icons/google_icon.svg" width="20" />
                        <div class="">{{ slotProps.data.type }}</div>
                      </div>
                      <div
                        v-if="slotProps.data.type == 'YouTube'"
                        class="flex gap-2"
                      >
                        <Image src="/icons/youtube_icon.svg" width="20" />
                        <div class="">{{ slotProps.data.type }}</div>
                      </div>
                      <div
                        v-if="slotProps.data.type == 'Custom'"
                        class="flex gap-2"
                      >
                        <Image src="/icons/custom_icon.svg" width="20" />
                        <div class="">{{ slotProps.data.type }}</div>
                      </div>
                    </div>
                  </template>
                </Column>
              </DataTable>
            </div>
          </AccordionContent>
        </AccordionPanel>
      </Accordion>
    </div>

    <div class="card p-6 shadow-xl rounded-xl border">
      <div class="text-center font-bold text-primary mb-4">
        Team Organization Chart
      </div>
      <OrganizationChart
        :value="teamOrg"
        :expanded="false"
        selectionMode="single"
      >
        <template #default="slotProps">
          <span>{{ slotProps.node.label }}</span>
        </template>
      </OrganizationChart>
    </div>
  </div>
</template>

<script>
import moment from "moment";
// import _ from "lodash";
export default {
  data() {
    return {
      team: {},
      data: {
        label: "Argentina",
        children: [
          {
            label: "Argentina",
            children: [
              {
                label: "Argentina",
              },
              {
                label: "Croatia",
              },
            ],
          },
          {
            label: "France",
            children: [
              {
                label: "France",
              },
              {
                label: "Morocco",
              },
            ],
          },
        ],
      },
      teamOrg: {},
      teamUsers: [],
    };
  },
  methods: {
    async onGetTeam() {
      try {
        let { data } = await this.$axios({
          url: `/team/${this.$route.params.id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        // console.log("team data : ", data);
        this.team = data?.data && { ...data.data };
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        await this.onGetTeamUsers();
      }
    },
    async onGetTeamUsers() {
      try {
        let { data } = await this.$axios({
          url: `/team-user/${this.$route.params.id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        // console.log(data);
        this.teamUsers = data?.data && [...data.data];

        this.onMakeTeamOrg();
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    formattedDate(date) {
      return moment(date).format("ddd DD - MM - YYYY @ hh:mm A");
    },
    onMakeTeamOrg() {
      let teamLeads = this.teamUsers
        .filter((team) => team.type == "Admin")
        .map((lead) => {
          return { label: lead.user.fullname };
        });

      let teamMembers = this.teamUsers
        .filter((team) => team.type == "Member")
        .map((member) => {
          return { label: member.user.fullname };
        });

      console.log(teamLeads);

      console.log(teamMembers);

      let teamOrg = Object.create({});

      teamOrg["label"] = this.team?.name;

      teamOrg["children"] = [];

      teamOrg.children.push(
        {
          label: "Team Leaders",
          children: [...teamLeads],
        },
        {
          label: "Team Members",
          children: [...teamMembers],
        }
      );

      // teamOrg["children"][0].label = "Team Leaders";

      // teamOrg["children"][0].children = [...teamLeads];

      // teamOrg["children"][1].label = "Team Members";

      // teamOrg["children"][1].children = [...teamMembers];

      console.log(teamOrg);

      this.teamOrg = { ...teamOrg };
    },
  },
  created() {
    this.onGetTeam();
  },
};
</script>

<style lang="scss" scoped></style>
