<template>
  <div v-if="property.length > 0">
    <!-- * Backup Code by Dyva -->
    <!-- <div class="mb-2 d-flex">
      <div style="width: 96px;">
        <p class="mb-0 mr-1 text-capitalize">
          <small>{{ property[0] | camelToNormal }}</small>
        </p>
      </div>
      <b-form-checkbox v-model="enabled" name="enabled" switch inline>
      </b-form-checkbox>
    </div> -->
    <div class="mb-2 d-flex">
      <div style="width: 96px;">
        <p class="mb-0 mr-1 text-capitalize">
          <small>Required</small>
        </p>
      </div>
      <b-form-checkbox
        v-model="required"
        :disabled="checkDisabledInEditor()"
        switch
        inline
      >
      </b-form-checkbox>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    property: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    selectedVersion() {
      return this.$store.state.formEditor.selectedVersion
    },
    isBulk() {
      return this.$store.state.formEditor.form.versions[this.selectedVersion]
        .is_bulk
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    },
    enabled: {
      get() {
        return this.property[1].enabled
      },
      set(value) {
        this.updateValidator(value, 'enabled')
      }
    },
    required: {
      get() {
        return this.property[1].required
      },
      set(value) {
        this.updateValidator(value, 'required')
      }
    },
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    }
  },
  methods: {
    updateValidator(value, prop) {
      const obj = {
        index: this.fieldSection?.index,
        prop: 'validator',
        value: {
          ...this.property[1],
          [prop]: value
        },
        formMode: this.formMode
      }
      this.$store.commit('formEditor/SET_PROPERTIES', obj)
      if (this.isBulk && this.formMode === 'builder')
        this.$store.dispatch('formEditor/setPropertyChildrens', obj)
    },
    checkDisabledInEditor() {
      if (this.isBulk && this.formMode === 'editor') return true
      return false
    }
  }
}
</script>
