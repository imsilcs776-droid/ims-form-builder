<template>
  <b-modal
    id="modal-add"
    cancel-variant="flat-secondary"
    ok-title="Submit"
    cancel-title="Cancel"
    title="Add Step"
    no-close-on-backdrop
    @show="resetModal"
    @hidden="resetModal"
    @ok="doAddStep"
  >
    <div>
      <v-select
        v-model="selectedForms"
        placeholder="Select forms"
        label="title"
        multiple
        :reduce="option => option.id"
        :options="forms"
      ></v-select>
    </div>
  </b-modal>
</template>

<script>
import vSelect from 'vue-select'

export default {
  components: {
    vSelect
  },
  data: () => ({
    selectedForms: []
  }),
  computed: {
    forms() {
      return this.$store.state.flowEditor.forms
    },
    flow() {
      return this.$store.state.flowEditor.flow
    }
  },
  methods: {
    resetModal() {
      this.selectedForms = []
    },
    async doAddStep() {
      const currentSteps = JSON.parse(JSON.stringify(this.flow.forms))
      const steps = this.selectedForms.map((d, i) => ({
        id: d,
        verifications: [],
        additional: {
          name: ''
        },
        order: currentSteps.length + i
      }))

      await this.$store.commit('flowEditor/SET_FLOW_FORMS', [
        ...currentSteps,
        ...steps
      ])
    }
  }
}
</script>
