<template>
  <div class="mb-2 d-flex">
    <div style="width: 96px;">
      <p class="mb-0 mr-1 text-capitalize">
        <small>{{ property[0] | camelToNormal }}</small>
      </p>
    </div>
    <b-form-checkbox
      v-model="dragable"
      name="dragable"
      :disabled="checkDisabledInEditor()"
      switch
      inline
    >
    </b-form-checkbox>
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
    dragable: {
      get() {
        return this.property[1]
      },
      set(value) {
        this.updateDragable(value)
      }
    },
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    }
  },
  methods: {
    updateDragable(value) {
      const obj = {
        index: this.fieldSection?.index,
        prop: 'dragable',
        value,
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
