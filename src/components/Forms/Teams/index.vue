<template>
  <div class="grid gap-6">
    <div class="col-12 w-full flex justify-between items-center">
      <div class="font-bold text-primary text-2xl">
        {{ formType == "add" ? `Create` : `Update` }} Team
      </div>
      <Button label="Go back" size="small" @click="$router.go(-1)" />
    </div>

    <div class="card shadow-md p-8">
      <v-form ref="teamsForm" autocomplete="off" @submit="onHandleFormSubmit">
        <div class="font-bold text-primary">Team Info</div>

        <Divider :class="'!mb-8'" />

        <div class="flex flex-col gap-4 w-3/5">
          <IftaLabel>
            <v-field
              name="Name"
              v-slot="{ value, handleChange, errors }"
              :rules="{ required: true }"
            >
              <InputText
                id="Name"
                name="Name"
                v-model="team.name"
                :modelValue="value"
                @update:modelValue="handleChange"
                :class="'w-full'"
              />
              <label for="Name">Name</label>

              <v-message name="Name" as="span" class="text-sm text-red-600">{{
                errors[0]
              }}</v-message>
            </v-field>
          </IftaLabel>

          <IftaLabel>
            <Textarea
              id="description"
              v-model="team.description"
              rows="5"
              :class="'w-full'"
              style="resize: vertical"
            />
            <label for="description">Description</label>
          </IftaLabel>

          <FloatLabel class="w-full" variant="in">
            <MultiSelect
              id="in_label"
              v-model="team.technologies"
              :options="allTechnologies"
              :optionLabel="'name'"
              :optionValue="'_id'"
              filter
              :maxSelectedLabels="3"
              class="w-full"
              variant="filled"
            />
            <label for="in_label">Skills</label>
          </FloatLabel>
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

    <template v-if="formType == 'edit'">
      <div class="card shadow-md">
        <div class="col-12 w-full flex justify-between items-center">
          <div class="font-bold text-primary">Team Leads</div>
          <Button
            label="Assign Leads"
            size="small"
            @click="modals.leads = !modals.leads"
          />
        </div>

        <Divider :class="'!mb-8'" />

        <DataTable
          :value="leads && [...leads]"
          tableStyle="min-width: 50rem"
          :rowHover="true"
          :loading="loadings.teamUsers"
        >
          <template #empty>
            <div class="h-[4rem] flex justify-center items-center">
              No team leads found.
            </div>
          </template>

          <Column header="Team">
            <template #body="slotProps">
              <div>{{ slotProps?.data?.team?.name }}</div>
            </template>
          </Column>

          <Column header="User">
            <template #body="slotProps">
              <div>{{ slotProps?.data?.user?.fullname }}</div>
            </template>
          </Column>

          <Column header="Created At">
            <template #body="slotProps">
              <div>
                {{
                  slotProps?.data?.createdAt
                    ? createdAt(slotProps.data.createdAt)
                    : "-"
                }}
              </div>
            </template>
          </Column>

          <Column header="Action" class="w-1">
            <template #body="slotProps">
              <Button
                type="button"
                icon="pi pi-fw pi-trash"
                @click="onDeleteUser(slotProps.data._id)"
                aria-haspopup="true"
                aria-controls="overlay_menu"
                size="small"
                severity="danger"
                text
              />
            </template>
          </Column>
        </DataTable>
      </div>

      <div class="card shadow-md">
        <div class="col-12 w-full flex justify-between items-center">
          <div class="font-bold text-primary">Team Members</div>
          <Button
            label="Assign Members"
            size="small"
            @click="modals.members = !modals.members"
          />
        </div>

        <Divider :class="'!mb-8'" />

        <DataTable
          :value="members && [...members]"
          tableStyle="min-width: 50rem"
          :rowHover="true"
          :loading="loadings.teamUsers"
        >
          <template #empty>
            <div class="h-[4rem] flex justify-center items-center">
              No team members found.
            </div>
          </template>

          <Column header="Team">
            <template #body="slotProps">
              <div>{{ slotProps?.data?.team?.name }}</div>
            </template>
          </Column>

          <Column header="User">
            <template #body="slotProps">
              <div>{{ slotProps?.data?.user?.fullname }}</div>
            </template>
          </Column>

          <Column header="Created At">
            <template #body="slotProps">
              <div>
                {{
                  slotProps?.data?.createdAt
                    ? createdAt(slotProps.data.createdAt)
                    : "-"
                }}
              </div>
            </template>
          </Column>

          <Column header="Action" class="w-1">
            <template #body="slotProps">
              <Button
                type="button"
                icon="pi pi-fw pi-trash"
                @click="onDeleteUser(slotProps.data._id)"
                aria-haspopup="true"
                aria-controls="overlay_menu"
                size="small"
                severity="danger"
                text
              />
            </template>
          </Column>
        </DataTable>
      </div>
    </template>

    <Dialog
      :visible="modals.leads"
      @update:visible="onCloseModel($event, 'Admin')"
      modal
      :header="'Assign Leads'"
      :style="{ width: '50rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :draggable="false"
    >
      <div class="flex flex-col gap-4">
        <div class="text-sm">Select one or more leads to this team</div>

        <div class="">
          <FloatLabel class="w-full" variant="in">
            <MultiSelect
              id="in_label"
              v-model="selectedLeads"
              :options="allLeads"
              :optionLabel="'fullname'"
              :optionValue="'_id'"
              filter
              :maxSelectedLabels="3"
              class="!w-full"
              variant="filled"
            />
            <label for="in_label">Leads</label>
          </FloatLabel>
        </div>
      </div>

      <template #footer>
        <div class="flex gap-6">
          <Button
            label="Close"
            rounded
            severity="secondary"
            :class="'!text-sm !px-8'"
            @click="modals.leads = !modals.leads"
          />
          <Button
            label="Confirm assign"
            @click="onAssignTeamUsers({ type: 'Admin' })"
            rounded
            :class="'!text-sm !px-8'"
          />
        </div>
      </template>
    </Dialog>

    <Dialog
      :visible="modals.members"
      @update:visible="onCloseModel($event, 'Member')"
      modal
      :header="'Assign Members'"
      :style="{ width: '50rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :draggable="false"
    >
      <div class="flex flex-col gap-4">
        <div class="text-sm">Select one or more members to this team</div>

        <div class="">
          <FloatLabel class="w-full" variant="in">
            <MultiSelect
              id="in_label"
              v-model="selectedMembers"
              :options="allMembers"
              :optionLabel="'fullname'"
              :optionValue="'_id'"
              filter
              :maxSelectedLabels="3"
              class="!w-full"
              variant="filled"
            />
            <label for="in_label">Members</label>
          </FloatLabel>
        </div>
      </div>

      <template #footer>
        <div class="flex gap-6">
          <Button
            label="Close"
            rounded
            severity="secondary"
            :class="'!text-sm !px-8'"
            @click="modals.members = !modals.members"
          />
          <Button
            label="Confirm assign"
            :class="'!text-sm !px-8'"
            @click="onAssignTeamUsers({ type: 'Member' })"
            rounded
          />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script>
// import _ from "lodash";
import moment from "moment";
export default {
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
      team: {
        name: null,
        description: null,
        technologies: [],
      },
      modals: {
        leads: false,
        members: false,
      },
      teamUsers: [],
      allLeads: [],
      allMembers: [],
      allTechnologies: [],
      selectedLeads: [],
      selectedMembers: [],
      loadings: {
        teamUsers: false,
        // teamLeads: false,
      },
    };
  },
  computed: {
    leads() {
      let leads = this.teamUsers.filter((item) => item.type == "Admin");
      return leads?.length ? leads : [];
    },
    members() {
      let members = this.teamUsers.filter((item) => item.type == "Member");
      return members?.length ? members : [];
    },
  },
  async mounted() {
    if (this.formType == "edit") {
      await this.onGetTeam();
      await this.onGetAllAdmins();
      await this.onGetAllMembers();
      await this.onGetUsers();
    }
    await this.onGetTechnologies();
  },
  methods: {
    onCloseModel(e, type) {
      //   console.log(e);
      if (type == "Admin") {
        this.modals.leads = e;
      } else {
        this.modals.members = e;
      }
    },
    createdAt(date) {
      return moment(date).format("lll");
    },
    async onHandleFormSubmit() {
      if (this.formType == "add") {
        await this.onAddTeam();
      } else {
        await this.onUpdateTeam();
      }
    },
    async onAddTeam() {
      try {
        let { data } = await this.$axios({
          url: `/team`,
          method: "POST",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: { ...this.team },
        });
        this.$router.push({ path: `/teams` });
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onUpdateTeam() {
      const { name, description, technologies } = this.team;
      try {
        let { data } = await this.$axios({
          url: `/team/${this.formID}`,
          method: "PATCH",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: { name, description, technologies },
        });
        this.$router.push({ path: `/teams` });
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onGetTeam() {
      try {
        let { data } = await this.$axios({
          url: `/team/${this.formID}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.team = { ...data.data };
        this.$refs.teamsForm.setFieldValue("Name", data.data.name);
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onGetAllAdmins() {
      try {
        let { data } = await this.$axios({
          url: `/admins`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.allLeads = data?.data && [...data.data];
        // console.log("Admins : ", data);
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onGetAllMembers() {
      try {
        let { data } = await this.$axios({
          url: `/members`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.allMembers = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onAssignTeamUsers({ type = "Member" }) {
      let payload = Object.create({});
      payload["team"] = this.$route.params.id;
      payload["type"] = type;
      payload["user"] =
        type == "Admin" ? [...this.selectedLeads] : [...this.selectedMembers];

      try {
        let { data } = await this.$axios({
          url: `/team-user`,
          method: "POST",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
          data: { ...payload },
        });

        type == "Admin"
          ? (this.modals.leads = false)
          : (this.modals.members = false);

        await this.onGetUsers();
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onGetUsers() {
      this.loadings.teamUsers = true;
      try {
        let { data } = await this.$axios({
          url: `/team-user/${this.$route.params.id}`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        this.teamUsers = data?.data && [...data.data];
      } catch (error) {
        console.error("Error : ", error);
      } finally {
        this.loadings.teamUsers = false;
      }
    },
    async onDeleteUser(id) {
      try {
        let { data } = await this.$axios({
          url: `/team-user/${id}`,
          method: "DELETE",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        await this.onGetUsers();
      } catch (error) {
        console.error("Error : ", error);
      }
    },
    async onGetTechnologies() {
      try {
        let { data } = await this.$axios({
          url: `/technologies`,
          method: "GET",
          headers: {
            Authorization: "Bearer " + window.localStorage.getItem("token"),
          },
        });
        // console.log("Technolgy : ", data);
        this.allTechnologies = data?.data && [...data.data];
      } catch (error) {
        console.error("Error");
      }
    },
  },
};
</script>

<style scoped></style>
