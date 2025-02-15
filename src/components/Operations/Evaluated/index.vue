<template>
  <div class="flex flex-col card p-6 rounded-xl shadow-md">
    <!-- Evaluated -->
    <div class="flex justify-between w-full items-center">
      <div class="text-lg font-bold text-primary">Evaluated</div>
      <Button
        label="Add evaluated option"
        size="small"
        @click="operationStore.$patch({ modals: { evaluated: true } })"
      />
    </div>

    <Divider class="!mb-10" />

    <div>
      <DataTable
        :value="allEvaluateds && [...allEvaluateds]"
        tableStyle="min-width: 50rem"
        :rowHover="true"
        :loading="loadings.evaluated"
      >
        <template #empty>
          <div class="h-[4rem] flex justify-center items-center">
            No evaluated found.
          </div>
        </template>

        <Column header="Label">
          <template #body="slotProps">
            <div>{{ slotProps?.data?.type }}</div>
          </template>
        </Column>

        <Column header="Value">
          <template #body="slotProps">
            <div>{{ slotProps?.data?.value }}</div>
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
              @click="
                operationStore.onDeleteEvaluated({ id: slotProps.data._id })
              "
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

    <Dialog
      :visible="modals.evaluated"
      modal
      :header="'Create Evaluated'"
      :style="{ width: '40rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :draggable="false"
      :closable="false"
    >
      <v-form>
        <div class="flex flex-col gap-4">
          <div class="text-sm">Select one or more members to this team</div>

          <IftaLabel>
            <v-field
              name="Label"
              v-slot="{ value, handleChange, errors }"
              :rules="{ required: true }"
            >
              <InputText
                id="Type"
                name="Type"
                v-model="evaluated.type"
                :modelValue="value"
                @update:modelValue="handleChange"
                :class="'w-full'"
              />
              <label for="Type">Type</label>

              <v-message name="Type" as="span" class="text-sm text-red-600">{{
                errors[0]
              }}</v-message>
            </v-field>
          </IftaLabel>

          <IftaLabel>
            <v-field
              name="Value"
              v-slot="{ value, handleChange, errors }"
              :rules="{ required: true }"
            >
              <InputText
                id="Value"
                name="Value"
                v-model="evaluated.value"
                :modelValue="value"
                @update:modelValue="handleChange"
                :class="'w-full'"
              />
              <label for="Value">Value</label>

              <v-message name="Value" as="span" class="text-sm text-red-600">{{
                errors[0]
              }}</v-message>
            </v-field>
          </IftaLabel>
        </div>
      </v-form>

      <template #footer>
        <div class="flex gap-6">
          <Button
            label="Close"
            rounded
            severity="secondary"
            :class="'!text-sm !px-8'"
            @click="modals.evaluated = !modals.evaluated"
          />
          <Button
            label="Confirm assign"
            :class="'!text-sm !px-8'"
            @click="operationStore.onAddEvaluated()"
            rounded
          />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script>
import { storeToRefs } from "pinia";
import { useOperations } from "@/stores/operations";
import moment from "moment";
export default {
  setup() {
    const operationStore = useOperations();
    const { allEvaluateds, modals, evaluated, loadings } =
      storeToRefs(operationStore);

    const createdAt = (date) => {
      return moment(date).format("lll");
    };

    return {
      allEvaluateds,
      createdAt,
      modals,
      evaluated,
      loadings,
      operationStore,
    };
  },
};
</script>

<style lang="scss" scoped></style>
